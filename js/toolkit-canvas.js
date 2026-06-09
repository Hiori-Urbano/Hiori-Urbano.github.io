/**
 * toolkit-canvas.js
 * Canvas 2D simulation for Digital Toolkit Network
 */

document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('toolkitCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const container = document.getElementById('toolkitCanvasContainer');
    
    let width, height;
    let animationId;
    
    const tools = [
        { name: 'HTML5', angle: 0 },
        { name: 'CSS3 / GSAP', angle: 45 },
        { name: 'JavaScript', angle: 90 },
        { name: 'TypeScript', angle: 135 },
        { name: 'React / Next.js', angle: 180 },
        { name: 'Three.js', angle: 225 },
        { name: 'Generative AI', angle: 270 },
        { name: 'Python', angle: 315 }
    ];
    
    let nodes = [];
    let centerNode = { x: 0, y: 0, radius: 40, name: 'Hiori Urbano' };
    let time = 0;
    
    function resize() {
        width = container.clientWidth;
        height = container.clientHeight;
        canvas.width = width * window.devicePixelRatio;
        canvas.height = height * window.devicePixelRatio;
        ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
        
        centerNode.x = width / 2;
        centerNode.y = height / 2;
        
        // Calculate orbit radius based on screen size
        const orbitRadius = Math.min(width, height) * 0.35;
        
        nodes = tools.map(tool => {
            const rad = tool.angle * Math.PI / 180;
            return {
                ...tool,
                baseAngle: rad,
                currentAngle: rad,
                orbitRadius: orbitRadius + (Math.random() * 20 - 10),
                radius: 30,
                x: 0, y: 0
            };
        });
    }
    
    function draw() {
        ctx.clearRect(0, 0, width, height);
        time += 0.002; // Rotation speed
        
        // Draw connections
        ctx.lineWidth = 1;
        nodes.forEach((node, i) => {
            node.currentAngle = node.baseAngle + time;
            
            // Calculate position
            node.x = centerNode.x + Math.cos(node.currentAngle) * node.orbitRadius;
            node.y = centerNode.y + Math.sin(node.currentAngle) * node.orbitRadius;
            
            // Draw line to center
            ctx.beginPath();
            ctx.moveTo(centerNode.x, centerNode.y);
            ctx.lineTo(node.x, node.y);
            
            // Glowing line effect based on distance/angle
            const opacity = 0.1 + (Math.sin(time * 5 + i) * 0.1 + 0.1);
            ctx.strokeStyle = `rgba(51, 168, 255, ${opacity})`;
            ctx.stroke();
            
            // Draw particle moving along the line occasionally
            const particlePos = (time * 2 + i * 0.5) % 1;
            if (particlePos < 1) {
                const px = centerNode.x + (node.x - centerNode.x) * particlePos;
                const py = centerNode.y + (node.y - centerNode.y) * particlePos;
                
                ctx.beginPath();
                ctx.arc(px, py, 2, 0, Math.PI * 2);
                ctx.fillStyle = '#33A8FF';
                ctx.fill();
            }
        });
        
        // Draw Nodes
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        
        nodes.forEach(node => {
            // Node circle
            ctx.beginPath();
            ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
            ctx.fillStyle = '#111111';
            ctx.fill();
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
            ctx.stroke();
            
            // Node text
            ctx.fillStyle = '#A0A0A0';
            ctx.font = '11px Inter';
            ctx.fillText(node.name, node.x, node.y);
        });
        
        // Draw Center Node
        ctx.beginPath();
        ctx.arc(centerNode.x, centerNode.y, centerNode.radius, 0, Math.PI * 2);
        
        // Pulse effect for center
        const pulseFactor = Math.sin(time * 10) * 5;
        const gradient = ctx.createRadialGradient(
            centerNode.x, centerNode.y, 0,
            centerNode.x, centerNode.y, centerNode.radius + pulseFactor
        );
        gradient.addColorStop(0, '#33A8FF');
        gradient.addColorStop(1, '#0A0A0A');
        
        ctx.fillStyle = gradient;
        ctx.fill();
        
        // Center text
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 12px Space Grotesk';
        
        const words = centerNode.name.split(' ');
        ctx.fillText(words[0], centerNode.x, centerNode.y - 6);
        ctx.fillText(words[1], centerNode.x, centerNode.y + 8);
        
        animationId = requestAnimationFrame(draw);
    }
    
    // Event Listeners
    window.addEventListener('resize', resize);
    
    // Initialize
    resize();
    
    // Only animate when in viewport using Intersection Observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                if (!animationId) draw();
            } else {
                if (animationId) {
                    cancelAnimationFrame(animationId);
                    animationId = null;
                }
            }
        });
    });
    
    observer.observe(container);
});
