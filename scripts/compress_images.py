import os
from PIL import Image, ImageOps

def compress_images():
    base_dir = 'assets/posts'
    target_size_kb = 400
    max_dimension = 1600

    for root, dirs, files in os.walk(base_dir):
        for file in files:
            ext = os.path.splitext(file)[1].lower()
            if ext not in ['.jpg', '.jpeg', '.png', '.webp']:
                continue

            file_path = os.path.join(root, file)
            old_size = os.path.getsize(file_path)
            
            try:
                with Image.open(file_path) as img:
                    width, height = img.size
                    
                    if old_size <= target_size_kb * 1024 and width <= max_dimension and height <= max_dimension:
                        continue

                    # Apply EXIF transpose
                    img = ImageOps.exif_transpose(img)
                    
                    # Downscale if needed
                    if width > max_dimension or height > max_dimension:
                        if width > height:
                            new_width = max_dimension
                            new_height = int(height * (max_dimension / width))
                        else:
                            new_height = max_dimension
                            new_width = int(width * (max_dimension / height))
                        img = img.resize((new_width, new_height), Image.Resampling.LANCZOS)

                    # Prepare save options
                    save_kwargs = {}
                    img_format = img.format or ext[1:].upper()
                    if img_format == 'MPO': # Handle some JPEG variations
                        img_format = 'JPEG'
                    
                    if img_format == 'JPEG' or ext in ['.jpg', '.jpeg']:
                        if img.mode in ('RGBA', 'P'):
                            img = img.convert('RGB')
                        save_kwargs = {
                            'quality': 80,
                            'optimize': True,
                            'progressive': True
                        }
                        img_format = 'JPEG'
                    elif img_format == 'PNG' or ext == '.png':
                        save_kwargs = {
                            'optimize': True
                        }
                        img_format = 'PNG'
                    elif img_format == 'WEBP' or ext == '.webp':
                        save_kwargs = {
                            'quality': 80
                        }
                        img_format = 'WEBP'

                    # Save to a temporary path to compare size
                    tmp_path = file_path + ".tmp"
                    img.save(tmp_path, format=img_format, **save_kwargs)
                    
                    new_size = os.path.getsize(tmp_path)
                    
                    if new_size < old_size:
                        os.replace(tmp_path, file_path)
                        print(f"{file_path}: {old_size/1024:.2f} KB -> {new_size/1024:.2f} KB")
                    else:
                        os.remove(tmp_path)
                        
            except Exception as e:
                print(f"Error processing {file_path}: {e}")

    # Second pass: PNG-to-JPEG conversion for large PNGs without real transparency
    import urllib.parse

    for root, dirs, files in os.walk(base_dir):
        for file in files:
            if not file.lower().endswith('.png'):
                continue

            file_path = os.path.join(root, file)
            old_size = os.path.getsize(file_path)

            if old_size <= 500 * 1024:
                continue

            try:
                with Image.open(file_path) as img:
                    has_no_transparency = False
                    if img.mode not in ('RGBA', 'LA', 'PA'):
                        if img.mode != 'P' or 'transparency' not in img.info:
                            has_no_transparency = True
                    else:
                        alpha = img.getchannel('A')
                        if alpha.getextrema()[0] == 255:
                            has_no_transparency = True

                    if not has_no_transparency:
                        continue

                    # Apply EXIF transpose
                    img = ImageOps.exif_transpose(img)

                    # Downscale longest side to at most 1600 (LANCZOS, no upscale)
                    width, height = img.size
                    if width > max_dimension or height > max_dimension:
                        if width > height:
                            new_width = max_dimension
                            new_height = int(height * (max_dimension / width))
                        else:
                            new_height = max_dimension
                            new_width = int(width * (max_dimension / height))
                        img = img.resize((new_width, new_height), Image.Resampling.LANCZOS)

                    # Convert to RGB
                    img = img.convert('RGB')

                    # Save as .jpg with same base name in the same folder
                    base_name = os.path.splitext(file)[0]
                    jpg_filename = base_name + ".jpg"
                    jpg_path = os.path.join(root, jpg_filename)
                    counter = 1
                    while os.path.exists(jpg_path):
                        jpg_filename = f"{base_name}-{counter}.jpg"
                        jpg_path = os.path.join(root, jpg_filename)
                        counter += 1

                    img.save(jpg_path, format='JPEG', quality=80, optimize=True, progressive=True)

                    new_size = os.path.getsize(jpg_path)
                    os.remove(file_path)

                    print(f"{jpg_path}: {old_size/1024:.2f} KB -> {new_size/1024:.2f} KB")

                    # Replace web path in _posts (.md and .html)
                    rel_png_path = os.path.relpath(file_path, 'assets/posts').replace('\\', '/')
                    rel_jpg_path = os.path.join(os.path.dirname(rel_png_path), jpg_filename).replace('\\', '/')

                    old_web_path = f"/assets/posts/{rel_png_path}"
                    new_web_path = f"/assets/posts/{rel_jpg_path}"

                    old_encoded = urllib.parse.quote(old_web_path, safe="/")
                    new_encoded = urllib.parse.quote(new_web_path, safe="/")

                    posts_dir = '_posts'
                    if os.path.exists(posts_dir):
                        for root_p, dirs_p, files_p in os.walk(posts_dir):
                            for post_file in files_p:
                                if post_file.endswith(('.md', '.html')):
                                    post_path = os.path.join(root_p, post_file)
                                    with open(post_path, 'r', encoding='utf-8', errors='ignore') as f:
                                        content = f.read()

                                    changed = False
                                    if old_web_path in content:
                                        content = content.replace(old_web_path, new_web_path)
                                        changed = True
                                    if old_encoded in content and old_encoded != old_web_path:
                                        content = content.replace(old_encoded, new_encoded)
                                        changed = True

                                    if changed:
                                        with open(post_path, 'w', encoding='utf-8') as f:
                                            f.write(content)

            except Exception as e:
                print(f"Error processing PNG conversion for {file_path}: {e}")

if __name__ == "__main__":
    compress_images()
    exit(0)
