/**
 * services-canvas.js
 * Canvas 2D simulation for Floating Services Ecosystem
 */

document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('servicesCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const container = document.getElementById('servicesCanvasContainer');
    const tooltip = document.getElementById('serviceTooltip');
    const tooltipTitle = document.getElementById('tooltipTitle');
    const tooltipDesc = document.getElementById('tooltipDesc');
    
    let width, height;
    let animationId;
    
    // The Services Data
    const services = [
        { id: 1, title: 'Landing Pages', desc: 'High-converting focused single-page experiences.', radius: 60, color: '#33A8FF' },
        { id: 2, title: 'Corporate Websites', desc: 'Robust, scalable presences for modern businesses.', radius: 80, color: '#2C2C2C' },
        { id: 3, title: 'E-Commerce', desc: 'Seamless digital storefronts optimized for sales.', radius: 75, color: '#1A1A1A' },
        { id: 4, title: 'UI/UX Design', desc: 'Intuitive, beautiful, user-centered interfaces.', radius: 65, color: '#222222' },
        { id: 5, title: 'Web Branding', desc: 'Cohesive digital identities across all touchpoints.', radius: 55, color: '#333333' },
        { id: 6, title: 'AI-Assisted Content', desc: 'Next-generation content generation and integration.', radius: 70, color: '#1E1E1E' }
    ];
    
    let nodes = [];
    let mouse = { x: -1000, y: -1000, isHovering: false, hoveredNode: null };
    
    function resize() {
        width = container.clientWidth;
        height = container.clientHeight;
        canvas.width = width * window.devicePixelRatio;
        canvas.height = height * window.devicePixelRatio;
        ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    }
    
    function initNodes() {
        nodes = services.map(srv => {
            return {
                ...srv,
                x: Math.random() * (width - srv.radius * 2) + srv.radius,
                y: Math.random() * (height - srv.radius * 2) + srv.radius,
                vx: (Math.random() - 0.5) * 1,
                vy: (Math.random() - 0.5) * 1,
                baseRadius: srv.radius,
                targetRadius: srv.radius
            };
        });
    }
    
    function draw() {
        ctx.clearRect(0, 0, width, height);
        
        // Draw connections first
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
        ctx.lineWidth = 1;
        for (let i = 0; i < nodes.length; i++) {
            for (let j = i + 1; j < nodes.length; j++) {
                const dx = nodes[i].x - nodes[j].x;
                const dy = nodes[i].y - nodes[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                
                if (dist < 250) {
                    ctx.beginPath();
                    ctx.moveTo(nodes[i].x, nodes[i].y);
                    ctx.lineTo(nodes[j].x, nodes[j].y);
                    ctx.stroke();
                }
            }
        }
        
        // Draw nodes
        let hoveredFound = null;
        
        nodes.forEach(node => {
            // Update positions
            node.x += node.vx;
            node.y += node.vy;
            
            // Bounce off walls
            if (node.x - node.radius < 0 || node.x + node.radius > width) node.vx *= -1;
            if (node.y - node.radius < 0 || node.y + node.radius > height) node.vy *= -1;
            
            // Keep inside bounds (safety)
            node.x = Math.max(node.radius, Math.min(width - node.radius, node.x));
            node.y = Math.max(node.radius, Math.min(height - node.radius, node.y));
            
            // Mouse interaction check
            const dx = mouse.x - node.x;
            const dy = mouse.y - node.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            
            if (dist < node.radius) {
                hoveredFound = node;
                node.targetRadius = node.baseRadius * 1.1; // Grow slightly on hover
            } else {
                node.targetRadius = node.baseRadius;
            }
            
            // Smooth radius transition
            node.radius += (node.targetRadius - node.radius) * 0.1;
            
            // Draw Circle
            ctx.beginPath();
            ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
            ctx.fillStyle = node.color;
            ctx.fill();
            
            // Draw Border
            ctx.lineWidth = 2;
            ctx.strokeStyle = node.id === 1 ? 'rgba(255,255,255,0.8)' : 'rgba(255,255,255,0.1)';
            ctx.stroke();
            
            // Draw Text
            ctx.fillStyle = '#FFFFFF';
            ctx.font = '600 12px Space Grotesk';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            
            // Word wrap title
            const words = node.title.split(' ');
            if (words.length > 1) {
                ctx.fillText(words[0], node.x, node.y - 8);
                ctx.fillText(words.slice(1).join(' '), node.x, node.y + 8);
            } else {
                ctx.fillText(node.title, node.x, node.y);
            }
        });
        
        // Update tooltip
        if (hoveredFound) {
            canvas.style.cursor = 'pointer';
            if (mouse.hoveredNode !== hoveredFound) {
                mouse.hoveredNode = hoveredFound;
                tooltipTitle.textContent = hoveredFound.title;
                tooltipDesc.textContent = hoveredFound.desc;
                tooltip.classList.add('visible');
            }
            // Position tooltip
            tooltip.style.left = mouse.x + 'px';
            tooltip.style.top = (mouse.y - 20) + 'px';
        } else {
            canvas.style.cursor = 'crosshair';
            mouse.hoveredNode = null;
            tooltip.classList.remove('visible');
        }
        
        animationId = requestAnimationFrame(draw);
    }
    
    // Event Listeners
    window.addEventListener('resize', () => {
        resize();
        initNodes(); // Reset positions on resize
    });
    
    canvas.addEventListener('mousemove', (e) => {
        const rect = canvas.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
    });
    
    canvas.addEventListener('mouseleave', () => {
        mouse.x = -1000;
        mouse.y = -1000;
    });
    
    // Initialize
    resize();
    initNodes();
    draw();
});
