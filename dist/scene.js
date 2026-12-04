/* =====================================================
   TICKET HALL 60FPS CANVAS ENGINE (v2)
   Articulated 2-joint human limbs, bags & espresso props,
   in-scene speech bubbles, cash register & booth lighting.
   ===================================================== */

class TicketHallScene {
    constructor(canvas, onBellClick, onCustomerClick) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.onBellClick = onBellClick;
        this.onCustomerClick = onCustomerClick;

        this.dpr = Math.min(window.devicePixelRatio || 1, 2);
        this.width = 720;
        this.height = 380;

        this.agents = [];
        this.exiting = [];
        this.tickets = [];
        this.particles = [];
        this.popups = [];
        this.speechBubbles = []; // { agentId, text, ttl, maxTtl }

        this.clerk = {
            state: 'idle',
            stateTimer: 0,
            blinkTimer: 2.4,
            isBlinking: false,
        };

        this.bellAnim = 0;
        this.registerPop = 0;
        this.doorOpen = 0;
        this.feverMode = false;
        this.nowServing = 1;
        this.time = 0;
        this.lastFrame = performance.now();
        this.hoveredAgentId = null;

        this.resize();
        window.addEventListener('resize', () => this.resize());
        this.bindEvents();
        this.seedDust();
        this.loop = this.loop.bind(this);
        requestAnimationFrame(this.loop);
    }

    resize() {
        const rect = this.canvas.parentElement.getBoundingClientRect();
        this.width = Math.max(320, Math.floor(rect.width));
        this.height = Math.max(300, Math.min(400, Math.floor(this.width * 0.54)));
        this.dpr = Math.min(window.devicePixelRatio || 1, 2);

        this.canvas.width = this.width * this.dpr;
        this.canvas.height = this.height * this.dpr;
        this.canvas.style.width = `${this.width}px`;
        this.canvas.style.height = `${this.height}px`;
        this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    }

    seedDust() {
        this.particles = [];
        for (let i = 0; i < 26; i++) {
            this.particles.push({
                x: Math.random() * this.width,
                y: Math.random() * this.height * 0.75,
                r: Math.random() * 1.6 + 0.5,
                vx: (Math.random() - 0.5) * 10,
                vy: -Math.random() * 6 - 2,
                alpha: Math.random() * 0.25 + 0.08,
                gold: false,
            });
        }
    }

    bindEvents() {
        this.canvas.addEventListener('mousemove', (e) => {
            const { x, y } = this.getPointerPos(e);
            const hit = this.hitTestAgent(x, y);
            const bellHit = this.hitTestBell(x, y);
            this.hoveredAgentId = hit ? hit.id : null;
            this.canvas.style.cursor = (hit || bellHit) ? 'pointer' : 'default';
        });

        this.canvas.addEventListener('click', (e) => {
            const { x, y } = this.getPointerPos(e);
            if (this.hitTestBell(x, y)) {
                this.ringBell();
                if (this.onBellClick) this.onBellClick();
                return;
            }
            const hit = this.hitTestAgent(x, y);
            if (hit) {
                hit.waveTimer = 1.1;
                this.say(hit.id, hit.appearance.speech, 2.4);
                if (this.onCustomerClick) this.onCustomerClick(hit.appearance);
            }
        });
    }

    getPointerPos(e) {
        const rect = this.canvas.getBoundingClientRect();
        return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    }

    getBoothGeometry() {
        const boothX = Math.max(88, this.width * 0.19);
        const floorY = this.height * 0.79;
        const counterTopY = floorY - 60;
        const bellX = boothX + 46;
        const bellY = counterTopY - 5;
        return { boothX, floorY, counterTopY, bellX, bellY };
    }

    hitTestBell(x, y) {
        const { bellX, bellY } = this.getBoothGeometry();
        return Math.hypot(x - bellX, y - bellY) < 24;
    }

    hitTestAgent(x, y) {
        for (let i = this.agents.length - 1; i >= 0; i--) {
            const a = this.agents[i];
            if (Math.abs(x - a.x) < 25 && y > a.y - 118 && y < a.y + 8) {
                return a;
            }
        }
        return null;
    }

    getQueueSlotX(index) {
        const { boothX } = this.getBoothGeometry();
        const firstSlot = boothX + 96;
        const spacing = Math.min(76, Math.max(48, (this.width - firstSlot - 66) / 4.35));
        return firstSlot + index * spacing;
    }

    say(agentId, text, duration = 2.2) {
        this.speechBubbles = this.speechBubbles.filter(b => b.agentId !== agentId);
        this.speechBubbles.push({ agentId, text, ttl: duration, maxTtl: duration });
    }

    syncQueue(customerAppearancesList, activeAnger = 0, isNewWave = false) {
        const { floorY } = this.getBoothGeometry();
        if (isNewWave) this.doorOpen = 1.0;

        const existingMap = new Map(this.agents.map(a => [a.id, a]));
        const nextAgents = [];

        customerAppearancesList.forEach((app, idx) => {
            const targetX = this.getQueueSlotX(idx);
            const targetY = floorY + (idx === 0 ? 5 : (idx % 2 === 0 ? 2 : -2));
            let agent = existingMap.get(app.id);

            if (!agent) {
                const startX = isNewWave ? this.width + 35 + idx * 48 : this.width + 28;
                agent = {
                    id: app.id,
                    appearance: app,
                    x: startX,
                    y: targetY,
                    targetX,
                    targetY,
                    scale: idx === 0 ? 1.04 : 0.97 - idx * 0.015,
                    walkPhase: Math.random() * Math.PI * 2,
                    idlePhase: Math.random() * Math.PI * 2,
                    blinkTimer: 1 + Math.random() * 3,
                    isBlinking: false,
                    watchTimer: 2 + Math.random() * 4,
                    checkingWatch: false,
                    waveTimer: 0,
                    hasCoffee: false,
                    patience: 100,
                    facing: -1,
                };
            } else {
                agent.appearance = app;
                agent.targetX = targetX;
                agent.targetY = targetY;
                agent.scale = idx === 0 ? 1.04 : 0.97 - idx * 0.015;
            }

            agent.patience = idx === 0 ? Math.max(0, 100 - activeAnger) : 100;
            nextAgents.push(agent);
        });

        this.agents = nextAgents;
        if (this.agents[0] && isNewWave) {
            this.say(this.agents[0].id, this.agents[0].appearance.speech, 2.5);
        }
    }

    setActivePatience(patience) {
        if (this.agents[0]) {
            this.agents[0].patience = Math.max(0, Math.min(100, patience));
        }
    }

    giveActiveCoffee() {
        if (this.agents[0]) {
            this.agents[0].hasCoffee = true;
            this.agents[0].waveTimer = 0.8;
            this.say(this.agents[0].id, "Ooh, thanks for the espresso! ☕", 2.4);
        }
    }

    setFever(active) {
        this.feverMode = active;
    }

    setNowServing(num) {
        this.nowServing = num;
    }

    ringBell() {
        this.bellAnim = 1.0;
        if (this.agents[0]) {
            this.agents[0].waveTimer = 0.7;
            this.say(this.agents[0].id, "Right here! Ready for my ticket!", 2.0);
        }
    }

    triggerServe(rewardText = '+100') {
        this.clerk.state = 'handing';
        this.clerk.stateTimer = 0.95;
        this.registerPop = 1.0;

        const { boothX, counterTopY } = this.getBoothGeometry();
        this.tickets.push({
            x: boothX - 10,
            y: counterTopY - 8,
            targetX: this.getQueueSlotX(0) - 10,
            targetY: counterTopY - 14,
            progress: 0,
        });

        if (this.agents[0]) {
            const served = this.agents.shift();
            served.exitMode = 'happy';
            served.targetX = -75;
            served.facing = -1;
            served.waveTimer = 1.3;
            served.hasTicket = true;
            this.exiting.push(served);
            this.say(served.id, pick(["Thanks! 🎟️", "So fast! ⭐", "Awesome! 🙌"]), 1.8);

            this.popups.push({
                x: served.x,
                y: served.y - 118,
                text: rewardText,
                color: '#fbbf24',
                life: 1.0,
            });
        }

        this.agents.forEach((a, idx) => {
            a.targetX = this.getQueueSlotX(idx);
            a.scale = idx === 0 ? 1.04 : 0.97 - idx * 0.015;
        });

        for (let i = 0; i < 18; i++) {
            this.particles.push({
                x: this.getQueueSlotX(0),
                y: counterTopY,
                r: Math.random() * 2.5 + 1,
                vx: (Math.random() - 0.5) * 95,
                vy: -Math.random() * 85 - 20,
                alpha: 0.95,
                gold: true,
                ttl: 0.95,
            });
        }
    }

    triggerWrong() {
        this.clerk.state = 'oops';
        this.clerk.stateTimer = 0.75;
        if (this.agents[0]) {
            this.say(this.agents[0].id, "Hold on, check that again! 😠", 2.0);
        }
    }

    triggerStormOff() {
        if (this.agents[0]) {
            const angry = this.agents.shift();
            angry.exitMode = 'angry';
            angry.facing = 1;
            angry.targetX = this.width + 75;
            this.exiting.push(angry);
            this.say(angry.id, "Too slow!! I'm leaving! 😡", 2.0);
        }
        this.agents.forEach((a, idx) => {
            a.targetX = this.getQueueSlotX(idx);
            a.scale = idx === 0 ? 1.04 : 0.97 - idx * 0.015;
        });
    }

    loop(now) {
        const dt = Math.min(0.05, (now - this.lastFrame) / 1000);
        this.lastFrame = now;
        this.time += dt;

        this.update(dt);
        this.draw();
        requestAnimationFrame(this.loop);
    }

    update(dt) {
        if (this.bellAnim > 0) this.bellAnim = Math.max(0, this.bellAnim - dt * 2.2);
        if (this.registerPop > 0) this.registerPop = Math.max(0, this.registerPop - dt * 1.4);
        if (this.doorOpen > 0) this.doorOpen = Math.max(0, this.doorOpen - dt * 0.65);

        if (this.clerk.stateTimer > 0) {
            this.clerk.stateTimer -= dt;
            if (this.clerk.stateTimer <= 0) this.clerk.state = 'idle';
        }
        this.clerk.blinkTimer -= dt;
        if (this.clerk.blinkTimer <= 0) {
            this.clerk.isBlinking = !this.clerk.isBlinking;
            this.clerk.blinkTimer = this.clerk.isBlinking ? 0.12 : 2.2 + Math.random() * 2.5;
        }

        this.agents.forEach((a) => {
            const dx = a.targetX - a.x;
            if (Math.abs(dx) > 1.5) {
                a.x += Math.sign(dx) * Math.min(Math.abs(dx), 185 * dt);
                a.isWalking = true;
                a.walkPhase += dt * 10.5;
            } else {
                a.x = a.targetX;
                a.isWalking = false;
            }

            a.idlePhase += dt * 2.4;
            if (a.waveTimer > 0) a.waveTimer = Math.max(0, a.waveTimer - dt);

            a.blinkTimer -= dt;
            if (a.blinkTimer <= 0) {
                a.isBlinking = !a.isBlinking;
                a.blinkTimer = a.isBlinking ? 0.11 : 2 + Math.random() * 3.5;
            }

            a.watchTimer -= dt;
            if (a.watchTimer <= 0) {
                a.checkingWatch = !a.checkingWatch;
                a.watchTimer = a.checkingWatch ? 1.5 : 3.5 + Math.random() * 4;
            }
        });

        this.exiting = this.exiting.filter(a => {
            const speed = a.exitMode === 'angry' ? 245 : 185;
            const dx = a.targetX - a.x;
            a.x += Math.sign(dx) * speed * dt;
            a.isWalking = true;
            a.walkPhase += dt * (a.exitMode === 'angry' ? 14 : 10);
            if (a.waveTimer > 0) a.waveTimer = Math.max(0, a.waveTimer - dt);
            return a.x > -85 && a.x < this.width + 85;
        });

        this.tickets = this.tickets.filter(t => {
            t.progress += dt * 2.1;
            return t.progress < 1;
        });

        this.particles = this.particles.filter(p => {
            p.x += p.vx * dt;
            p.y += p.vy * dt;
            if (p.gold) {
                p.vy += 125 * dt;
                p.ttl -= dt;
                p.alpha = Math.max(0, p.ttl);
                return p.ttl > 0;
            }
            if (p.y < 0) p.y = this.height * 0.75;
            if (p.x < 0) p.x = this.width;
            if (p.x > this.width) p.x = 0;
            return true;
        });

        this.popups = this.popups.filter(pop => {
            pop.y -= 28 * dt;
            pop.life -= dt * 0.85;
            return pop.life > 0;
        });

        this.speechBubbles = this.speechBubbles.filter(b => {
            b.ttl -= dt;
            return b.ttl > 0;
        });
    }

    draw() {
        const ctx = this.ctx;
        const w = this.width;
        const h = this.height;
        const { boothX, floorY, counterTopY } = this.getBoothGeometry();

        ctx.clearRect(0, 0, w, h);

        // 1. Hall Architecture
        const wallGrad = ctx.createLinearGradient(0, 0, 0, floorY);
        wallGrad.addColorStop(0, this.feverMode ? '#1e1329' : '#0b1324');
        wallGrad.addColorStop(1, this.feverMode ? '#171024' : '#111c33');
        ctx.fillStyle = wallGrad;
        ctx.fillRect(0, 0, w, floorY);

        ctx.strokeStyle = 'rgba(148, 163, 184, 0.055)';
        ctx.lineWidth = 1;
        for (let px = 40; px < w; px += 92) {
            ctx.strokeRect(px, 24, 72, floorY - 40);
        }

        // Overhead Station Clock / Schedule Board in Center-Right
        const boardX = w * 0.56;
        ctx.fillStyle = '#070d1b';
        this.roundRect(ctx, boardX - 66, 22, 132, 36, 8, true, false);
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.25)';
        ctx.strokeRect(boardX - 66, 22, 132, 36);
        ctx.fillStyle = '#38bdf8';
        ctx.font = '700 8px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('METRO EXPRESS HALL', boardX, 36);
        ctx.fillStyle = this.feverMode ? '#fbbf24' : '#94a3b8';
        ctx.font = '700 9px "JetBrains Mono", monospace';
        ctx.fillText(this.feverMode ? '★ FEVER BONUS ACTIVE ★' : `QUEUE LENGTH: ${this.agents.length}`, boardX, 49);

        // Overhead Spotlight Cones
        [boothX, w * 0.56, w * 0.84].forEach((sx, idx) => {
            const spot = ctx.createRadialGradient(sx, 8, 6, sx, floorY * 0.55, 195);
            const alpha = idx === 0 ? (this.feverMode ? 0.26 : 0.16) : 0.07;
            spot.addColorStop(0, this.feverMode ? `rgba(251, 191, 36, ${alpha})` : `rgba(253, 224, 142, ${alpha})`);
            spot.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.fillStyle = spot;
            ctx.fillRect(sx - 205, 0, 410, floorY);
        });

        // Sliding Glass Entrance Doors
        const doorW = 68;
        const doorH = 136;
        const doorX = w - doorW - 18;
        const doorY = floorY - doorH;
        ctx.fillStyle = '#070c17';
        ctx.fillRect(doorX, doorY, doorW, doorH);
        const slide = this.doorOpen * 24;
        ctx.fillStyle = 'rgba(56, 189, 248, 0.11)';
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.28)';
        ctx.lineWidth = 1.5;
        ctx.fillRect(doorX - slide * 0.5, doorY, doorW / 2 - 2, doorH);
        ctx.strokeRect(doorX - slide * 0.5, doorY, doorW / 2 - 2, doorH);
        ctx.fillRect(doorX + doorW / 2 + 2 + slide * 0.5, doorY, doorW / 2 - 2, doorH);
        ctx.strokeRect(doorX + doorW / 2 + 2 + slide * 0.5, doorY, doorW / 2 - 2, doorH);

        ctx.fillStyle = 'rgba(16, 185, 129, 0.18)';
        this.roundRect(ctx, doorX + 10, doorY - 20, 48, 14, 4, true, false);
        ctx.fillStyle = '#34d399';
        ctx.font = 'bold 8px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('ENTRANCE', doorX + 34, doorY - 10);

        this.drawPlant(ctx, doorX - 24, floorY);

        // 2. Polished Marble Floor
        const floorGrad = ctx.createLinearGradient(0, floorY, 0, h);
        floorGrad.addColorStop(0, '#162137');
        floorGrad.addColorStop(1, '#090e1a');
        ctx.fillStyle = floorGrad;
        ctx.fillRect(0, floorY, w, h - floorY);

        ctx.strokeStyle = 'rgba(148, 163, 184, 0.08)';
        ctx.beginPath();
        ctx.moveTo(0, floorY);
        ctx.lineTo(w, floorY);
        for (let i = -2; i <= 10; i++) {
            const topX = (w / 8) * i;
            const botX = w * 0.5 + (topX - w * 0.5) * 1.45;
            ctx.moveTo(topX, floorY);
            ctx.lineTo(botX, h);
        }
        ctx.stroke();

        // 3. Overhead Booth LED Sign
        const signW = 152;
        const signH = 34;
        const signX = boothX - signW / 2;
        const signY = 18;
        ctx.fillStyle = '#060b16';
        this.roundRect(ctx, signX, signY, signW, signH, 9, true, false);
        ctx.strokeStyle = this.feverMode ? '#fbbf24' : 'rgba(251, 191, 36, 0.45)';
        ctx.lineWidth = 1.5;
        this.roundRect(ctx, signX, signY, signW, signH, 9, false, true);

        ctx.fillStyle = '#94a3b8';
        ctx.font = '700 8px "Inter", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('COUNTER 01 • SERVING', boothX, signY + 12);

        ctx.fillStyle = '#fbbf24';
        ctx.font = '800 13px "JetBrains Mono", monospace';
        ctx.fillText(`TICKET #${String(this.nowServing).padStart(2, '0')}`, boothX, signY + 27);

        // 4. Booth Interior & Clerk
        const boothW = 132;
        const boothTop = 64;
        ctx.fillStyle = '#0d1729';
        this.roundRect(ctx, boothX - boothW / 2, boothTop, boothW, floorY - boothTop, 10, true, false);

        this.drawClerk(ctx, boothX, counterTopY + 34);

        // POS Monitor & Register Drawer Pop
        ctx.fillStyle = '#1e293b';
        this.roundRect(ctx, boothX - 52, counterTopY - 22, 28, 20, 3, true, false);
        ctx.fillStyle = 'rgba(56, 189, 248, 0.55)';
        ctx.fillRect(boothX - 49, counterTopY - 19, 22, 13);

        // Tempered Glass Booth Window
        ctx.fillStyle = 'rgba(186, 230, 253, 0.07)';
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.35)';
        ctx.lineWidth = 2;
        this.roundRect(ctx, boothX - boothW / 2, boothTop, boothW, counterTopY - boothTop, { tl: 10, tr: 10, bl: 0, br: 0 }, true, true);

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(boothX - 40, boothTop + 6);
        ctx.lineTo(boothX - 20, boothTop + 6);
        ctx.lineTo(boothX - 50, counterTopY - 8);
        ctx.lineTo(boothX - 60, counterTopY - 8);
        ctx.closePath();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
        ctx.fill();
        ctx.restore();

        // Acoustic speaker circle
        ctx.beginPath();
        ctx.arc(boothX + 16, counterTopY - 38, 10, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(251, 191, 36, 0.16)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.55)';
        ctx.lineWidth = 1.2;
        ctx.stroke();

        // Counter Desk
        const deskGrad = ctx.createLinearGradient(0, counterTopY, 0, floorY);
        deskGrad.addColorStop(0, '#5c3b1e');
        deskGrad.addColorStop(0.18, '#3b2410');
        deskGrad.addColorStop(1, '#1e1208');
        ctx.fillStyle = deskGrad;
        this.roundRect(ctx, boothX - boothW / 2 - 10, counterTopY, boothW + 20, floorY - counterTopY, 5, true, false);

        if (this.registerPop > 0) {
            ctx.fillStyle = '#22c55e';
            ctx.font = '800 9px "JetBrains Mono", monospace';
            ctx.fillText('PAID ✓', boothX - 38, counterTopY + 14);
        }

        ctx.fillStyle = '#85582e';
        this.roundRect(ctx, boothX - boothW / 2 - 14, counterTopY - 4, boothW + 28, 8, 4, true, false);

        this.drawDeskBell(ctx);

        // 5. Stanchions
        this.drawStanchions(ctx, boothX + 78, floorY - 30);

        // 6. Articulated Humans
        const allHumans = [...this.exiting, ...this.agents].sort((a, b) => a.y - b.y);
        for (const human of allHumans) {
            this.drawHuman(ctx, human, human.id === this.hoveredAgentId);
        }

        // 7. In-Scene Speech Bubbles above Characters
        for (const b of this.speechBubbles) {
            const owner = allHumans.find(h => h.id === b.agentId);
            if (!owner) continue;
            const alpha = Math.min(1, b.ttl * 2);
            this.drawSpeechBubble(ctx, owner.x, owner.y - 122 * owner.scale, b.text, alpha);
        }

        // 8. Sliding Tickets
        for (const t of this.tickets) {
            const ease = 1 - Math.pow(1 - t.progress, 3);
            const tx = t.x + (t.targetX - t.x) * ease;
            const ty = t.y + (t.targetY - t.y) * ease - Math.sin(t.progress * Math.PI) * 16;
            ctx.save();
            ctx.translate(tx, ty);
            ctx.rotate(-0.15 + t.progress * 0.25);
            ctx.fillStyle = '#fbbf24';
            this.roundRect(ctx, -14, -7, 28, 14, 3, true, false);
            ctx.strokeStyle = '#78350f';
            ctx.lineWidth = 1;
            ctx.strokeRect(-11, -4, 22, 8);
            ctx.restore();
        }

        // 9. Particles & Popups
        for (const p of this.particles) {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = p.gold ? `rgba(251, 191, 36, ${p.alpha})` : `rgba(226, 232, 240, ${p.alpha})`;
            ctx.fill();
        }

        for (const pop of this.popups) {
            ctx.save();
            ctx.globalAlpha = Math.max(0, pop.life);
            ctx.font = '800 13px "JetBrains Mono", monospace';
            ctx.textAlign = 'center';
            ctx.fillStyle = 'rgba(6, 11, 22, 0.78)';
            ctx.fillText(pop.text, pop.x + 1, pop.y + 1);
            ctx.fillStyle = pop.color;
            ctx.fillText(pop.text, pop.x, pop.y);
            ctx.restore();
        }
    }

    drawSpeechBubble(ctx, x, y, text, alpha) {
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.font = '600 11px "Inter", sans-serif';
        const clipped = text.length > 34 ? text.slice(0, 32) + '…' : text;
        const padX = 10;
        const bw = Math.min(220, ctx.measureText(clipped).width + padX * 2);
        const bh = 24;
        const bx = Math.max(10, Math.min(this.width - bw - 10, x - bw / 2));
        const by = Math.max(8, y - bh);

        ctx.fillStyle = 'rgba(15, 23, 42, 0.94)';
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)';
        ctx.lineWidth = 1.2;
        this.roundRect(ctx, bx, by, bw, bh, 8, true, true);

        ctx.fillStyle = '#f8fafc';
        ctx.textAlign = 'center';
        ctx.fillText(clipped, bx + bw / 2, by + 15.5);
        ctx.restore();
    }

    drawPlant(ctx, x, floorY) {
        ctx.fillStyle = '#334155';
        ctx.beginPath();
        ctx.moveTo(x - 10, floorY - 20);
        ctx.lineTo(x + 10, floorY - 20);
        ctx.lineTo(x + 7, floorY);
        ctx.lineTo(x - 7, floorY);
        ctx.closePath();
        ctx.fill();

        [-0.6, -0.25, 0.15, 0.55].forEach((ang, i) => {
            ctx.save();
            ctx.translate(x, floorY - 20);
            ctx.rotate(ang + Math.sin(this.time * 1.5 + i) * 0.04);
            ctx.fillStyle = i % 2 === 0 ? '#15803d' : '#16a34a';
            ctx.beginPath();
            ctx.ellipse(0, -14, 4, 14, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        });
    }

    drawDeskBell(ctx) {
        const { bellX, bellY } = this.getBoothGeometry();
        const bounce = Math.sin(this.bellAnim * Math.PI * 4) * this.bellAnim * 3;
        ctx.save();
        ctx.translate(bellX, bellY + bounce);
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(-9, 1, 18, 3);
        const bellGrad = ctx.createRadialGradient(-2, -4, 1, 0, -2, 10);
        bellGrad.addColorStop(0, '#fef08a');
        bellGrad.addColorStop(1, '#d97706');
        ctx.fillStyle = bellGrad;
        ctx.beginPath();
        ctx.arc(0, 1, 8, Math.PI, 0);
        ctx.fill();
        ctx.fillStyle = '#fbbf24';
        ctx.beginPath();
        ctx.arc(0, -8, 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }

    drawStanchions(ctx, startX, y) {
        const endX = this.width - 54;
        const count = 3;
        const step = (endX - startX) / (count - 1);
        if (step < 40) return;

        ctx.strokeStyle = '#b91c1c';
        ctx.lineWidth = 3;
        for (let i = 0; i < count - 1; i++) {
            const x1 = startX + i * step;
            const x2 = x1 + step;
            ctx.beginPath();
            ctx.moveTo(x1, y - 22);
            ctx.quadraticCurveTo((x1 + x2) / 2, y - 8, x2, y - 22);
            ctx.stroke();
        }

        for (let i = 0; i < count; i++) {
            const px = startX + i * step;
            ctx.fillStyle = '#d97706';
            ctx.fillRect(px - 2, y - 26, 4, 34);
            ctx.fillStyle = '#fbbf24';
            ctx.beginPath();
            ctx.arc(px, y - 27, 4, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#92400e';
            ctx.fillRect(px - 7, y + 6, 14, 3);
        }
    }

    drawClerk(ctx, x, y) {
        const bob = Math.sin(this.time * 2.2) * 1.5;
        ctx.save();
        ctx.translate(x, y + bob);

        ctx.fillStyle = '#1e3a5f';
        this.roundRect(ctx, -18, -32, 36, 40, 10, true, false);
        ctx.fillStyle = '#f8fafc';
        ctx.beginPath();
        ctx.moveTo(-7, -32);
        ctx.lineTo(7, -32);
        ctx.lineTo(0, -18);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#fbbf24';
        ctx.fillRect(-1.5, -26, 3, 12);

        ctx.fillStyle = '#e2b185';
        ctx.fillRect(-4, -40, 8, 10);
        ctx.beginPath();
        ctx.ellipse(0, -50, 11.5, 13, 0, 0, Math.PI * 2);
        ctx.fillStyle = '#f0c49a';
        ctx.fill();

        ctx.fillStyle = '#2d1c12';
        ctx.beginPath();
        ctx.arc(0, -53, 12, Math.PI * 0.95, Math.PI * 2.05);
        ctx.fill();

        ctx.fillStyle = '#1e1b18';
        if (this.clerk.isBlinking) {
            ctx.fillRect(-6, -50, 3.5, 1);
            ctx.fillRect(2.5, -50, 3.5, 1);
        } else {
            ctx.beginPath();
            ctx.arc(-4, -50, 1.5, 0, Math.PI * 2);
            ctx.arc(4, -50, 1.5, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.strokeStyle = '#991b1b';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        if (this.clerk.state === 'oops') ctx.arc(0, -43, 2.5, 0, Math.PI * 2);
        else ctx.arc(0, -45, 4, 0.15 * Math.PI, 0.85 * Math.PI);
        ctx.stroke();

        const reach = this.clerk.state === 'handing' ? 14 : 0;
        ctx.strokeStyle = '#1e3a5f';
        ctx.lineWidth = 6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(15, -24);
        ctx.lineTo(22 + reach, -12 - reach * 0.4);
        ctx.stroke();

        ctx.restore();
    }

    drawHuman(ctx, a, isHovered) {
        const app = a.appearance;
        const palette = this.getPalette(app);

        const walkSin = a.isWalking ? Math.sin(a.walkPhase) : 0;
        const bob = a.isWalking ? Math.abs(walkSin) * 3.2 : Math.sin(a.idlePhase) * 1.4;
        const impatientTap = (!a.isWalking && a.patience < 55) ? Math.abs(Math.sin(this.time * 7)) * 2.5 : 0;

        ctx.save();
        ctx.translate(a.x, a.y);

        // Ground shadow
        ctx.fillStyle = 'rgba(0, 0, 0, 0.36)';
        ctx.beginPath();
        ctx.ellipse(0, 2, 16 * a.scale, 5 * a.scale, 0, 0, Math.PI * 2);
        ctx.fill();

        if (a === this.agents[0] || isHovered) {
            ctx.strokeStyle = a === this.agents[0] ? 'rgba(251, 191, 36, 0.7)' : 'rgba(56, 189, 248, 0.65)';
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.ellipse(0, 2, 20 * a.scale, 6.5 * a.scale, 0, 0, Math.PI * 2);
            ctx.stroke();
        }

        ctx.scale(a.scale * a.facing, a.scale);
        ctx.translate(0, -bob);

        // --- ARTICULATED 2-JOINT LEGS (thigh + knee + calf + shoe) ---
        const legSwing = a.isWalking ? walkSin * 20 : 0;
        const backLegSwing = a.isWalking ? -walkSin * 20 : 0;
        const frontKnee = a.isWalking ? Math.max(0, -Math.cos(a.walkPhase) * 26) : 0;
        const backKnee = a.isWalking ? Math.max(0, Math.cos(a.walkPhase) * 26) : 0;

        this.drawArticulatedLeg(ctx, -3.5, -36, backLegSwing, backKnee, palette.pantsDark, palette.shoe, 0);
        this.drawArticulatedLeg(ctx, 3.5, -36, legSwing, frontKnee, palette.pants, palette.shoe, impatientTap);

        // --- BACK ARM (2-segment shoulder -> elbow -> hand) ---
        const armSwing = a.isWalking ? walkSin * 18 : 0;
        this.drawArticulatedArm(ctx, -8, -68, -armSwing, 12, palette.shirtDark, palette.skin, false, false);

        // --- BACKPACK PROP (for some patrons) ---
        if (app.hasBag) {
            ctx.fillStyle = '#334155';
            this.roundRect(ctx, -16, -69, 8, 24, 4, true, false);
            ctx.fillStyle = '#475569';
            ctx.fillRect(-15, -63, 6, 4);
        }

        // --- TORSO ---
        ctx.fillStyle = palette.shirt;
        this.roundRect(ctx, -12, -72, 24, 38, 7, true, false);
        // Lapel / collar
        ctx.fillStyle = 'rgba(255,255,255,0.16)';
        ctx.beginPath();
        ctx.moveTo(-4, -72);
        ctx.lineTo(4, -72);
        ctx.lineTo(2, -56);
        ctx.lineTo(-2, -56);
        ctx.closePath();
        ctx.fill();

        // --- NECK & HEAD ---
        ctx.fillStyle = palette.skinDark;
        ctx.fillRect(-3.5, -80, 7, 10);
        ctx.fillStyle = palette.skin;
        ctx.beginPath();
        ctx.ellipse(0, -90, 11, 13, 0, 0, Math.PI * 2);
        ctx.fill();

        // Cheek warmth
        ctx.fillStyle = 'rgba(225, 29, 72, 0.14)';
        ctx.beginPath();
        ctx.arc(5.5, -87, 3, 0, Math.PI * 2);
        ctx.fill();

        this.drawHair(ctx, app.hairStyle, palette.hair);
        this.drawFace(ctx, a, palette);

        // --- FRONT ARM (Waving / Watch / Espresso Cup / Ticket) ---
        let shoulderAng = armSwing;
        let elbowBend = 14;
        if (a.waveTimer > 0) {
            shoulderAng = -112 + Math.sin(this.time * 16) * 20;
            elbowBend = 32;
        } else if (a.exitMode === 'angry') {
            shoulderAng = -126 + Math.sin(this.time * 18) * 18;
            elbowBend = 25;
        } else if (!a.isWalking && (a.checkingWatch || a.hasCoffee)) {
            shoulderAng = -26;
            elbowBend = 68;
        }

        this.drawArticulatedArm(ctx, 8, -68, shoulderAng, elbowBend, palette.shirt, palette.skin, a.hasTicket, a.hasCoffee);

        // Mood / VIP badge
        ctx.scale(a.facing, 1);
        if (a.patience < 40 && !a.exitMode) {
            ctx.font = '14px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(a.patience < 20 ? '💢' : '💧', 12, -108);
        } else if (app.isVip) {
            ctx.font = '13px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('👑', 0, -107);
        }

        ctx.restore();
    }

    drawArticulatedLeg(ctx, offsetX, hipY, hipDeg, kneeDeg, pantsColor, shoeColor, footTap) {
        const thighLen = 17;
        const calfLen = 16 - footTap;
        ctx.save();
        ctx.translate(offsetX, hipY);
        ctx.rotate((hipDeg * Math.PI) / 180);

        ctx.strokeStyle = pantsColor;
        ctx.lineWidth = 7.2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, thighLen);
        ctx.stroke();

        ctx.translate(0, thighLen);
        ctx.rotate((kneeDeg * Math.PI) / 180);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, calfLen);
        ctx.stroke();

        ctx.fillStyle = shoeColor;
        this.roundRect(ctx, -3, calfLen - 2, 10.5, 5, 2.5, true, false);
        ctx.restore();
    }

    drawArticulatedArm(ctx, shoulderX, shoulderY, shoulderDeg, elbowDeg, sleeveColor, skinColor, hasTicket, hasCoffee) {
        const upperLen = 14;
        const foreLen = 12;
        ctx.save();
        ctx.translate(shoulderX, shoulderY);
        ctx.rotate((shoulderDeg * Math.PI) / 180);

        ctx.strokeStyle = sleeveColor;
        ctx.lineWidth = 6.2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, upperLen);
        ctx.stroke();

        ctx.translate(0, upperLen);
        ctx.rotate((-elbowDeg * Math.PI) / 180);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, foreLen);
        ctx.stroke();

        ctx.fillStyle = skinColor;
        ctx.beginPath();
        ctx.arc(0, foreLen + 1, 3.2, 0, Math.PI * 2);
        ctx.fill();

        if (hasTicket) {
            ctx.fillStyle = '#fbbf24';
            ctx.fillRect(-3, foreLen + 1, 10, 6);
        } else if (hasCoffee) {
            ctx.fillStyle = '#f8fafc';
            ctx.fillRect(-3, foreLen - 4, 7, 8);
            ctx.fillStyle = '#78350f';
            ctx.fillRect(-3, foreLen - 4, 7, 2.5);
        }

        ctx.restore();
    }

    drawHair(ctx, style, color) {
        ctx.fillStyle = color;
        if (style === 'hair-long') {
            ctx.beginPath();
            ctx.arc(0, -93, 12.2, Math.PI * 0.85, Math.PI * 2.15);
            ctx.fill();
            ctx.fillRect(-12, -93, 6, 19);
        } else if (style === 'hair-curly') {
            [-7, -2, 3, 7].forEach((hx, i) => {
                ctx.beginPath();
                ctx.arc(hx, -101 + (i % 2) * 2, 5.5, 0, Math.PI * 2);
                ctx.fill();
            });
        } else if (style === 'hair-spiky') {
            ctx.beginPath();
            ctx.moveTo(-11, -94);
            ctx.lineTo(-7, -106);
            ctx.lineTo(-1, -100);
            ctx.lineTo(4, -107);
            ctx.lineTo(9, -98);
            ctx.lineTo(11, -93);
            ctx.closePath();
            ctx.fill();
        } else {
            ctx.beginPath();
            ctx.arc(0, -94, 11.8, Math.PI * 0.9, Math.PI * 2.1);
            ctx.fill();
        }
    }

    drawFace(ctx, a, palette) {
        const eyeX = 4.5;
        const eyeY = -90;

        if (a.isBlinking) {
            ctx.strokeStyle = '#1e1b18';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(eyeX - 2, eyeY);
            ctx.lineTo(eyeX + 2, eyeY);
            ctx.stroke();
        } else {
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.ellipse(eyeX, eyeY, 2.6, 2.2, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#1e1b18';
            ctx.beginPath();
            ctx.arc(eyeX + 0.6, eyeY, 1.4, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.strokeStyle = palette.hair;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        if (a.patience < 40 || a.exitMode === 'angry') {
            ctx.moveTo(eyeX - 3, eyeY - 5);
            ctx.lineTo(eyeX + 3, eyeY - 3);
        } else {
            ctx.moveTo(eyeX - 3, eyeY - 4);
            ctx.lineTo(eyeX + 3, eyeY - 4.5);
        }
        ctx.stroke();

        ctx.strokeStyle = '#991b1b';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        if (a.exitMode === 'happy' || a.patience > 65) {
            ctx.arc(3.5, -84, 3.2, 0.1 * Math.PI, 0.85 * Math.PI);
        } else if (a.patience > 35) {
            ctx.moveTo(1.5, -83);
            ctx.lineTo(6.5, -83);
        } else {
            ctx.arc(3.5, -80, 3, 1.15 * Math.PI, 1.85 * Math.PI);
        }
        ctx.stroke();

        if (a.appearance.accessory === 'acc-glasses') {
            ctx.strokeStyle = '#1e293b';
            ctx.lineWidth = 1.3;
            ctx.strokeRect(eyeX - 3.5, eyeY - 3, 7, 5.5);
        } else if (a.appearance.accessory === 'acc-shades' || a.appearance.isVip) {
            ctx.fillStyle = '#0f172a';
            ctx.fillRect(eyeX - 4, eyeY - 3, 8, 5.5);
            ctx.strokeStyle = '#fbbf24';
            ctx.lineWidth = 1;
            ctx.strokeRect(eyeX - 4, eyeY - 3, 8, 5.5);
        } else if (a.appearance.accessory === 'acc-cap') {
            ctx.fillStyle = '#dc2626';
            ctx.beginPath();
            ctx.arc(0, -96, 11.5, Math.PI, 0);
            ctx.fill();
            ctx.fillRect(2, -97, 13, 3.2);
        }
    }

    getPalette(app) {
        const skins = {
            'skin-light':  { skin: '#f5d0b5', skinDark: '#dfb292' },
            'skin-medium': { skin: '#d4a574', skinDark: '#b88856' },
            'skin-tan':    { skin: '#c08c5a', skinDark: '#9e6f42' },
            'skin-brown':  { skin: '#8d5524', skinDark: '#6e4017' },
            'skin-dark':   { skin: '#5c3310', skinDark: '#422308' },
        };
        const hairs = {
            'hair-brown':  '#5c3d2e',
            'hair-black':  '#1a1a2e',
            'hair-blonde': '#d4a56a',
            'hair-red':    '#9b3535',
            'hair-blue':   '#3b6fa0',
            'hair-silver': '#cbd5e1',
        };
        const shirts = {
            'shirt-blue':   { shirt: '#2563eb', shirtDark: '#1d4ed8' },
            'shirt-green':  { shirt: '#16a34a', shirtDark: '#15803d' },
            'shirt-red':    { shirt: '#dc2626', shirtDark: '#b91c1c' },
            'shirt-purple': { shirt: '#7c3aed', shirtDark: '#6d28d9' },
            'shirt-orange': { shirt: '#ea580c', shirtDark: '#c2410c' },
            'shirt-pink':   { shirt: '#db2777', shirtDark: '#be185d' },
            'shirt-teal':   { shirt: '#0d9488', shirtDark: '#0f766e' },
            'shirt-gold':   { shirt: '#d97706', shirtDark: '#b45309' },
        };
        const s = skins[app.skinTone] || skins['skin-light'];
        const sh = shirts[app.shirtColor] || shirts['shirt-blue'];
        return {
            skin: s.skin,
            skinDark: s.skinDark,
            hair: hairs[app.hairColor] || '#1a1a2e',
            shirt: sh.shirt,
            shirtDark: sh.shirtDark,
            pants: '#1e293b',
            pantsDark: '#0f172a',
            shoe: '#090d16',
        };
    }

    roundRect(ctx, x, y, w, h, r, fill, stroke) {
        const rad = typeof r === 'number' ? { tl: r, tr: r, br: r, bl: r } : r;
        ctx.beginPath();
        ctx.moveTo(x + rad.tl, y);
        ctx.lineTo(x + w - rad.tr, y);
        ctx.quadraticCurveTo(x + w, y, x + w, y + rad.tr);
        ctx.lineTo(x + w, y + h - rad.br);
        ctx.quadraticCurveTo(x + w, y + h, x + w - rad.br, y + h);
        ctx.lineTo(x + rad.bl, y + h);
        ctx.quadraticCurveTo(x, y + h, x, y + h - rad.bl);
        ctx.lineTo(x, y + rad.tl);
        ctx.quadraticCurveTo(x, y, x + rad.tl, y);
        ctx.closePath();
        if (fill) ctx.fill();
        if (stroke) ctx.stroke();
    }
}
