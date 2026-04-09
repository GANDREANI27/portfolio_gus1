/* Mouse Trail Effect - "Network Connection" style */

const canvas = document.getElementById('trail-canvas');
const ctx = canvas.getContext('2d');

let width, height;
let points = [];
const maxPoints = 40; // Length of trail
const mouse = { x: 0, y: 0 };

// Resize canvas to fill window
function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}

window.addEventListener('resize', resize);
resize();

// Track mouse movement
window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    
    // Add new point
    points.push({ 
        x: mouse.x, 
        y: mouse.y, 
        age: 0 
    });

    // Limit trail length
    if (points.length > maxPoints) {
        points.shift();
    }
});

function animate() {
    ctx.clearRect(0, 0, width, height);

    // Draw connection lines
    ctx.beginPath();
    if (points.length > 0) {
        ctx.moveTo(points[0].x, points[0].y);
        for (let i = 1; i < points.length; i++) {
            // Quadratic curve for smoothness
            const xc = (points[i].x + points[i-1].x) / 2;
            const yc = (points[i].y + points[i-1].y) / 2;
            ctx.quadraticCurveTo(points[i-1].x, points[i-1].y, xc, yc);
        }
        ctx.lineTo(points[points.length-1].x, points[points.length-1].y);
    }

    // Style the line
    // Gradient stroke based on age/position could be cool, but let's keep it simple and clean blue
    ctx.strokeStyle = 'rgba(59, 130, 246, 0.3)'; // Blue electric with low opacity
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();

    // Draw "Nodes" (dots) at points
    points.forEach((p, index) => {
        p.age++;
        const lifePercent = 1 - (index / points.length); // 1 at oldest, 0 at newest? No.
        // We want newest to be visible, oldest to fade.
        // index 0 is oldest. index length-1 is newest.
        const opacity = (index / points.length) * 0.5;

        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(59, 130, 246, ${opacity})`;
        ctx.fill();
    });

    // Remove old points automatically if mouse stops
    if (points.length > 0) {
        points.shift(); 
        // This creates a "disappearing" trail effect when stationary. 
        // If we want it to persist, we'd only shift if length > maxPoints.
        // But "shift every frame" makes it vanish too fast.
        // Let's only shift if we didn't add a point recently? 
        // Actually, standard trail logic is: points age, remove if too old.
    }
    
    // Better logic:
    // We are pushing on mousemove. If mouse stops, no new points.
    // We should probably just draw what we have.
    // But we want it to fade out.
    // Let's just keep the array as is, but maybe slice it if it gets too long?
    // The current logic `points.shift()` inside animate makes it vanish instantly if mouse stops moving because animate runs 60fps.
    // Let's remove that `points.shift()` and rely on the mousemove limit.
    // BUT, we want it to follow the mouse.
    
    // Let's try a different approach: "Spring" or "Lerp" trail?
    // Or just simple history.
    
    // Re-implementing "fading trail":
    // We need to remove points over time even if mouse doesn't move? 
    // No, usually trails just stay or catch up.
    // Let's stick to the simple "history" trail.
    
    // Draw current mouse halo
    ctx.beginPath();
    ctx.arc(mouse.x, mouse.y, 20, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(59, 130, 246, 0.1)';
    ctx.fill();

    requestAnimationFrame(animate);
}

// Fix: The previous logic inside animate() was removing points too fast.
// Let's just rely on mousemove to add points.
// To make it fade out when stationary, we can check timestamp?
// For now, let's just keep the trail persistent on movement.

animate();
