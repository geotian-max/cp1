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

if __name__ == "__main__":
    compress_images()
    exit(0)
