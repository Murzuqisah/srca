#!/usr/bin/env python3
"""Generate PWA icons for SRCA manifest.json"""

from PIL import Image, ImageDraw, ImageFont
import os

def create_icon(size, output_path):
    """Create a simple SRCA icon"""
    # Create image with transparent background
    img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    
    # Colors (earthy theme)
    bg_color = (96, 108, 56)  # olive_leaf
    accent_color = (221, 161, 94)  # sunlit_clay
    
    # Draw background circle
    margin = size // 8
    draw.ellipse([margin, margin, size-margin, size-margin], fill=bg_color)
    
    # Draw globe/connectivity symbol
    center = size // 2
    radius = size // 4
    
    # Draw globe outline
    draw.ellipse([center-radius, center-radius, center+radius, center+radius], 
                outline=accent_color, width=size//32)
    
    # Draw connection lines
    line_width = size // 48
    # Horizontal line
    draw.line([center-radius, center, center+radius, center], 
             fill=accent_color, width=line_width)
    # Vertical line  
    draw.line([center, center-radius, center, center+radius], 
             fill=accent_color, width=line_width)
    
    # Draw connection dots
    dot_size = size // 24
    positions = [
        (center-radius//2, center-radius//2),
        (center+radius//2, center-radius//2),
        (center-radius//2, center+radius//2),
        (center+radius//2, center+radius//2)
    ]
    
    for x, y in positions:
        draw.ellipse([x-dot_size, y-dot_size, x+dot_size, y+dot_size], 
                    fill=accent_color)
    
    # Save image
    img.save(output_path, 'PNG')
    print(f"Generated {output_path}")

def main():
    # Create public directory if it doesn't exist
    public_dir = "/home/anonymous_vi/Documents/smart-rural-connectivity-assist/web/public"
    os.makedirs(public_dir, exist_ok=True)
    
    # Generate required icon sizes
    sizes = [192, 512]
    
    for size in sizes:
        output_path = os.path.join(public_dir, f"icon-{size}x{size}.png")
        create_icon(size, output_path)
    
    # Also create favicon
    favicon_path = os.path.join(public_dir, "favicon.ico")
    create_icon(32, favicon_path.replace('.ico', '.png'))
    
    # Convert PNG to ICO for favicon
    try:
        img = Image.open(favicon_path.replace('.ico', '.png'))
        img.save(favicon_path, format='ICO', sizes=[(32, 32)])
        os.remove(favicon_path.replace('.ico', '.png'))
        print(f"Generated {favicon_path}")
    except Exception as e:
        print(f"Could not create ICO favicon: {e}")

if __name__ == "__main__":
    main()
