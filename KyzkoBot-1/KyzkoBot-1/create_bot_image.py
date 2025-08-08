from PIL import Image, ImageDraw, ImageFont
import os

# Crear imagen de 400x400
width, height = 400, 400
image = Image.new('RGB', (width, height), '#1a1a2e')
draw = ImageDraw.Draw(image)

# Fondo circular
draw.ellipse([10, 10, 390, 390], fill='#0f3460', outline='#e94560', width=5)

# Cabeza del robot
head_x, head_y = 160, 100
head_w, head_h = 80, 60
draw.rounded_rectangle([head_x, head_y, head_x + head_w, head_y + head_h], 
                      radius=10, fill='#16213e', outline='#e94560', width=3)

# Ojos
eye1_x, eye1_y = 175, 120
eye2_x, eye2_y = 215, 120
draw.ellipse([eye1_x, eye1_y, eye1_x + 12, eye1_y + 12], fill='#e94560')
draw.ellipse([eye2_x, eye2_y, eye2_x + 12, eye2_y + 12], fill='#e94560')
draw.ellipse([eye1_x + 3, eye1_y + 3, eye1_x + 9, eye1_y + 9], fill='#ffffff')
draw.ellipse([eye2_x + 3, eye2_y + 3, eye2_x + 9, eye2_y + 9], fill='#ffffff')

# Antena
draw.line([200, 100, 200, 70], fill='#e94560', width=4)
draw.ellipse([195, 65, 205, 75], fill='#e94560')

# Boca
draw.rounded_rectangle([185, 140, 215, 150], radius=5, fill='#e94560')

# Cuerpo
body_x, body_y = 170, 170
body_w, body_h = 60, 80
draw.rounded_rectangle([body_x, body_y, body_x + body_w, body_y + body_h], 
                      radius=15, fill='#16213e', outline='#e94560', width=3)

# Panel del pecho
panel_x, panel_y = 180, 185
panel_w, panel_h = 40, 50
draw.rounded_rectangle([panel_x, panel_y, panel_x + panel_w, panel_y + panel_h], 
                      radius=8, fill='#1a1a2e', outline='#e94560', width=2)

# Brazos
arm1_x, arm1_y = 130, 180
arm2_x, arm2_y = 240, 180
arm_w, arm_h = 30, 15
draw.rounded_rectangle([arm1_x, arm1_y, arm1_x + arm_w, arm1_y + arm_h], 
                      radius=8, fill='#16213e', outline='#e94560', width=2)
draw.rounded_rectangle([arm2_x, arm2_y, arm2_x + arm_w, arm2_y + arm_h], 
                      radius=8, fill='#16213e', outline='#e94560', width=2)

# Controles en los brazos
draw.ellipse([140, 185, 150, 195], fill='#e94560')
draw.ellipse([250, 185, 260, 195], fill='#e94560')

# Corona (Lords Mobile)
crown_points = [(200, 50), (190, 65), (210, 65)]
draw.polygon(crown_points, fill='#ffd700', outline='#ff8c00')
draw.ellipse([196, 55, 204, 63], fill='#ff8c00')

# Texto KYZKO en el panel
try:
    # Intentar usar una fuente, si no existe usar la default
    font_large = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 16)
    font_small = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 12)
except:
    font_large = ImageFont.load_default()
    font_small = ImageFont.load_default()

# Texto KYZKO
draw.text((200, 200), "KYZKO", font=font_large, fill='#e94560', anchor='mm')
draw.text((200, 220), "BOT", font=font_small, fill='#ffffff', anchor='mm')

# Detalles adicionales
draw.ellipse([190, 275, 210, 295], fill='#e94560')  # Botón central
draw.rectangle([185, 305, 215, 315], fill='#0f3460')  # Base

# Guardar imagen
image.save('images/bot_logo.jpg', 'JPEG', quality=95)
print("✅ Imagen del bot creada exitosamente: images/bot_logo.jpg")