/**
 * Super Nario - Phaser 3 Platformer
 * Core Logic & Mechanics
 */

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'game-container',
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 1200 },
            debug: false
        }
    },
    scene: [] // Added dynamically
};

// Global State
let score = 0;
let lives = 3;

// --- TEXTURE GENERATOR (MARIO STYLE) ---
function createTextures(scene) {
    const graphics = scene.make.graphics();

    // Player (Now Goomba-like)
    graphics.clear();
    graphics.fillStyle(0xaa6600, 1);
    graphics.fillEllipse(16, 14, 14, 12);
    graphics.fillStyle(0xffeedd, 1);
    graphics.fillEllipse(16, 18, 10, 8);
    graphics.fillStyle(0x000000, 1);
    graphics.fillRect(10, 8, 4, 6);
    graphics.fillRect(18, 8, 4, 6);
    graphics.fillStyle(0x222222, 1);
    graphics.fillRect(6, 24, 8, 8);
    graphics.fillRect(18, 24, 8, 8);
    graphics.generateTexture('player', 32, 32);

    // Enemy (Now Mario-like)
    graphics.clear();
    graphics.fillStyle(0x0055aa, 1);
    graphics.fillRect(4, 16, 24, 12);
    graphics.fillStyle(0xff0000, 1);
    graphics.fillRect(4, 10, 24, 6);
    graphics.fillStyle(0xffccaa, 1);
    graphics.fillRect(8, 4, 16, 12);
    graphics.fillStyle(0xff0000, 1);
    graphics.fillRect(6, 0, 20, 6);
    graphics.fillStyle(0x000000, 1);
    graphics.fillRect(18, 6, 2, 4);
    graphics.fillStyle(0x553311, 1);
    graphics.fillRect(4, 28, 8, 4);
    graphics.fillRect(20, 28, 8, 4);
    graphics.generateTexture('enemy', 32, 32);

    // Platform - Grass (Mario Ground Style)
    graphics.clear();
    graphics.fillStyle(0x885522, 1);
    graphics.fillRect(0, 0, 32, 32);
    graphics.fillStyle(0x22aa22, 1);
    graphics.fillRect(0, 0, 32, 8);
    graphics.fillStyle(0x44dd44, 1);
    graphics.fillRect(0, 0, 32, 2);
    graphics.fillStyle(0x663300, 1);
    graphics.fillRect(4, 12, 4, 4);
    graphics.fillRect(20, 20, 4, 4);
    graphics.generateTexture('platform', 32, 32);

    // Coin (Shiny Gold)
    graphics.clear();
    graphics.fillStyle(0xffcc00, 1);
    graphics.fillCircle(8, 8, 7);
    graphics.lineStyle(2, 0xaa8800, 1);
    graphics.strokeCircle(8, 8, 7);
    // Shine
    graphics.fillStyle(0xffffff, 0.8);
    graphics.fillRect(4, 4, 2, 4);
    graphics.generateTexture('coin', 16, 16);

    // Goal (Mario Flag)
    graphics.clear();
    // Pole
    graphics.fillStyle(0xcccccc, 1);
    graphics.fillRect(0, 0, 4, 64);
    // Flag (Green)
    graphics.fillStyle(0x22aa22, 1);
    graphics.fillTriangle(4, 0, 40, 15, 4, 30);
    // Ball on top
    graphics.fillStyle(0xcc0000, 1);
    graphics.fillCircle(2, 0, 4);
    graphics.generateTexture('flag', 40, 64);

    // Brick (Floating Platform)
    graphics.clear();
    graphics.fillStyle(0xcc6633, 1);
    graphics.fillRect(0, 0, 32, 32);
    graphics.lineStyle(2, 0x000000, 0.3);
    graphics.strokeRect(0, 0, 32, 32);
    graphics.lineStyle(1, 0xffffff, 0.2);
    graphics.strokeLineShape(new Phaser.Geom.Line(0, 1, 32, 1));
    graphics.generateTexture('brick', 32, 32);

    // Pipe (Green)
    graphics.clear();
    graphics.fillStyle(0x22aa22, 1);
    graphics.fillRect(0, 0, 64, 96);
    graphics.lineStyle(4, 0x115511, 1);
    graphics.strokeRect(0, 0, 64, 96);
    // Pipe Rim
    graphics.fillStyle(0x33cc33, 1);
    graphics.fillRect(-4, 0, 72, 24);
    graphics.strokeRect(-4, 0, 72, 24);
    graphics.generateTexture('pipe', 64, 96);

    // Piranha Plant
    graphics.clear();
    graphics.fillStyle(0xff0000, 1);
    graphics.fillEllipse(16, 16, 12, 16);
    graphics.fillStyle(0xffffff, 1);
    graphics.fillCircle(10, 10, 3);
    graphics.fillCircle(22, 18, 3);
    graphics.fillStyle(0xffffff, 1);
    graphics.fillRect(4, 14, 24, 4); // Mouth area
    graphics.generateTexture('piranha', 32, 32);

    // Particle
    graphics.clear();
    graphics.fillStyle(0xffffff, 1);
    graphics.fillRect(0, 0, 4, 4);
    graphics.generateTexture('particle', 4, 4);

    // Smart Enemy (Mario-like with Green clothes)
    graphics.clear();
    // Overalls (Blue stays same or could be different, let's keep it blue for contrast)
    graphics.fillStyle(0x0055aa, 1);
    graphics.fillRect(4, 16, 24, 12);
    // Shirt (Green)
    graphics.fillStyle(0x22aa22, 1);
    graphics.fillRect(4, 10, 24, 6);
    // Face
    graphics.fillStyle(0xffccaa, 1);
    graphics.fillRect(8, 4, 16, 12);
    // Hat (Green)
    graphics.fillStyle(0x22aa22, 1);
    graphics.fillRect(6, 0, 20, 6);
    // Eye
    graphics.fillStyle(0x000000, 1);
    graphics.fillRect(18, 6, 2, 4);
    // Shoes
    graphics.fillStyle(0x553311, 1);
    graphics.fillRect(4, 28, 8, 4);
    graphics.fillRect(20, 28, 8, 4);
    graphics.generateTexture('smart_enemy', 32, 32);

    // Flying Enemy (Red Shell with Wings)
    graphics.clear();
    graphics.fillStyle(0xcc0000, 1); // Red shell
    graphics.fillEllipse(16, 18, 14, 10);
    graphics.fillStyle(0xffffff, 1); // Wings
    graphics.fillTriangle(4, 12, 12, 4, 12, 12); // Left wing
    graphics.fillTriangle(28, 12, 20, 4, 20, 12); // Right wing
    graphics.fillStyle(0xffeeaa, 1); // Head
    graphics.fillCircle(24, 12, 6);
    graphics.generateTexture('flying_enemy', 32, 32);
}

// --- SCENE: BOOT ---
class BootScene extends Phaser.Scene {
    constructor() { super('BootScene'); }
    create() {
        createTextures(this);
        this.scene.start('MenuScene');
    }
}

// --- SCENE: MENU ---
class MenuScene extends Phaser.Scene {
    constructor() { super('MenuScene'); }
    create() {
        const { width, height } = this.scale;

        // Background Sky
        const sky = this.add.graphics();
        sky.fillGradientStyle(0x87CEEB, 0x87CEEB, 0x1E90FF, 0x1E90FF, 1);
        sky.fillRect(0, 0, width, height);

        // Ground decorative line (Mario-like)
        const ground = this.add.graphics();
        ground.fillStyle(0x885522, 1);
        ground.fillRect(0, height - 40, width, 40);
        ground.fillStyle(0x22aa22, 1);
        ground.fillRect(0, height - 40, width, 10);

        // Procedural Clouds with drifting animation
        const cloudGroup = this.add.group();
        for (let i = 0; i < 8; i++) {
            const cx = Math.random() * width;
            const cy = Math.random() * height * 0.4;
            const cloud = this.add.container(cx, cy);

            const c1 = this.add.circle(0, 0, 30, 0xffffff, 0.8);
            const c2 = this.add.circle(25, 10, 25, 0xffffff, 0.8);
            const c3 = this.add.circle(-25, 10, 25, 0xffffff, 0.8);

            cloud.add([c1, c2, c3]);
            cloudGroup.add(cloud);

            // Drift animation
            this.tweens.add({
                targets: cloud,
                x: cx + 100,
                duration: 5000 + Math.random() * 5000,
                yoyo: true,
                repeat: -1,
                ease: 'Sine.easeInOut'
            });
        }

        // Title with high contrast (Stroke + Shadow)
        const title = this.add.text(width / 2, height / 2 - 120, 'SUPER NARIO', {
            fontFamily: 'Outfit',
            fontSize: '80px',
            fill: '#ffffff',
            fontWeight: '900',
            stroke: '#1a1a2e',
            strokeThickness: 10
        }).setOrigin(0.5);

        title.setShadow(5, 5, 'rgba(0,0,0,0.5)', 10);

        // Subtitle
        this.add.text(width / 2, height / 2 - 30, 'A AVENTURA PROCEDURAL', {
            fontFamily: 'Outfit',
            fontSize: '22px',
            fill: '#ffffff',
            fontWeight: 'bold',
            stroke: '#000000',
            strokeThickness: 3
        }).setOrigin(0.5);

        // Start Button (Premium Styling)
        const btnContainer = this.add.container(width / 2, height / 2 + 100);

        const btnBg = this.add.graphics();
        btnBg.fillStyle(0x4ecca3, 1);
        btnBg.fillRoundedRect(-120, -35, 240, 70, 15);
        btnBg.lineStyle(4, 0xffffff, 1);
        btnBg.strokeRoundedRect(-120, -35, 240, 70, 15);

        const btnText = this.add.text(0, 0, 'INICIAR FASE', {
            fontFamily: 'Outfit',
            fontSize: '32px',
            fill: '#1a1a2e',
            fontWeight: '900'
        }).setOrigin(0.5);

        btnContainer.add([btnBg, btnText]);
        btnContainer.setSize(240, 70).setInteractive({ useHandCursor: true });

        // Hover effects
        btnContainer.on('pointerover', () => {
            this.tweens.add({
                targets: btnContainer,
                scale: 1.1,
                duration: 200,
                ease: 'Back.easeOut'
            });
        });

        btnContainer.on('pointerout', () => {
            this.tweens.add({
                targets: btnContainer,
                scale: 1.0,
                duration: 200,
                ease: 'Back.easeOut'
            });
        });

        btnContainer.on('pointerdown', () => {
            score = 0;
            lives = 3;
            this.cameras.main.fadeOut(500, 0, 0, 0);
            this.cameras.main.once('camerafadeoutcomplete', () => {
                this.scene.start('PlayScene');
            });
        });

        // Instructions
        this.add.text(width / 2, height - 80, 'SETAS / WASD: MOVER | ESPAÇO: PULAR', {
            fontFamily: 'Outfit',
            fontSize: '18px',
            fill: '#ffffff',
            fontWeight: 'bold'
        }).setOrigin(0.5);
    }
}

// --- SCENE: PLAY ---
class PlayScene extends Phaser.Scene {
    constructor() { super('PlayScene'); }

    create() {
        this.physics.world.setBounds(0, 0, 3200, 600);

        // Background Sky with Clouds (Parallax-ish)
        const sky = this.add.graphics();
        sky.fillGradientStyle(0x87CEEB, 0x87CEEB, 0xadd8e6, 0xadd8e6, 1);
        sky.fillRect(0, 0, 3200, 600).setScrollFactor(0);

        // Procedural Clouds in background
        for (let i = 0; i < 20; i++) {
            const cx = Math.random() * 3200;
            const cy = Math.random() * 200;
            this.add.circle(cx, cy, 40, 0xffffff, 0.6).setScrollFactor(0.3);
            this.add.circle(cx + 30, cy + 10, 30, 0xffffff, 0.6).setScrollFactor(0.3);
        }

        // Level Groups
        this.platforms = this.physics.add.staticGroup();
        this.coins = this.physics.add.group();
        this.enemies = this.physics.add.group();
        this.smartEnemies = this.physics.add.group();
        this.flyingEnemies = this.physics.add.group();
        this.piranhas = this.physics.add.group();

        // Level Data (Simplificado)
        this.createLevel();

        // Player
        this.player = this.physics.add.sprite(100, 450, 'player');
        this.player.setCollideWorldBounds(true);
        this.player.setBounce(0.1);

        // Physics Collisions
        this.physics.add.collider(this.player, this.platforms);
        this.physics.add.collider(this.enemies, this.platforms);
        this.physics.add.collider(this.smartEnemies, this.platforms);
        this.physics.add.collider(this.flyingEnemies, this.platforms);
        this.physics.add.collider(this.coins, this.platforms);

        // Overlaps
        this.physics.add.overlap(this.player, this.coins, this.collectCoin, null, this);
        this.physics.add.collider(this.player, this.enemies, this.handleEnemyCollision, null, this);
        this.physics.add.collider(this.player, this.smartEnemies, this.handleEnemyCollision, null, this);
        this.physics.add.collider(this.player, this.flyingEnemies, this.handleEnemyCollision, null, this);
        this.physics.add.overlap(this.player, this.piranhas, this.handleEnemyCollision, null, this);
        this.physics.add.overlap(this.player, this.flag, this.winGame, null, this);

        // Camera
        this.cameras.main.setBounds(0, 0, 3200, 600);
        this.cameras.main.startFollow(this.player, true, 0.1, 0.1);

        // Controls
        this.cursors = this.input.keyboard.createCursorKeys();
        this.wasd = this.input.keyboard.addKeys('W,A,S,D');

        // HUD
        this.hud = this.add.container(0, 0).setScrollFactor(0);
        this.scoreText = this.add.text(20, 20, `Moedas: ${score}`, { fontSize: '24px', fontFamily: 'Outfit' });
        this.livesText = this.add.text(20, 50, `Vidas: ${lives}`, { fontSize: '24px', fontFamily: 'Outfit' });
        this.hud.add([this.scoreText, this.livesText]);
    }

    createLevel() {
        // Irregular Base Ground (Hills and Valleys, no pits)
        let currentHeight = 580;
        this.terrainHeights = []; // Track height for each X column

        for (let x = 0; x < 3200; x += 32) {
            // Chance to change height (create a hill or step)
            if (x > 200 && x < 2900 && Math.random() < 0.2) {
                // Change height by 32px or 64px up/down
                const change = Phaser.Math.RND.pick([-64, -32, 32, 64]);
                currentHeight = Phaser.Math.Clamp(currentHeight + change, 450, 580);
            }

            // NOVO: Forçar terreno plano no final para a bandeira
            if (x >= 3000) {
                currentHeight = 580;
            }

            // Store height mapping
            this.terrainHeights[Math.floor(x / 32)] = currentHeight;

            // Fill the column to the bottom to make it look like solid ground
            for (let y = currentHeight; y <= 600; y += 32) {
                this.platforms.create(x, y, 'platform');
            }

            // Chance for a Pipe (Stability fix: ensure 3 flat blocks)
            const pipeCount = this.platforms.getChildren().filter(c => c.texture.key === 'pipe').length;
            const idx = Math.floor(x / 32);
            const isSolidGround = idx > 1 &&
                this.terrainHeights[idx] === this.terrainHeights[idx - 1] &&
                this.terrainHeights[idx] === this.terrainHeights[idx + 1] &&
                this.terrainHeights[idx] === this.terrainHeights[idx - 2];

            if (x > 600 && x < 2600 && pipeCount < 3 && isSolidGround && Math.random() < 0.1) {
                this.platforms.create(x + 48, currentHeight - 48, 'pipe');

                const piranha = this.piranhas.create(x + 48, currentHeight - 48, 'piranha');
                piranha.body.setAllowGravity(false);
                piranha.setDepth(-1);

                this.tweens.add({
                    targets: piranha,
                    y: currentHeight - 110,
                    duration: 2000,
                    yoyo: true,
                    repeat: -1,
                    delay: Math.random() * 2000
                });
                x += 96;
            }

            // Random enemy on a flat ground section (Original Mario-like)
            else if (x > 300 && x < 2900 && Math.random() < 0.05) {
                const enemy = this.enemies.create(x, currentHeight - 40, 'enemy');
                enemy.setVelocityX(Phaser.Math.Between(0, 1) ? 80 : -80);
                enemy.setBounce(1, 0);
                enemy.setCollideWorldBounds(true);
            }
        }

        // Procedural Floating Platforms & Coins & Enemies
        let lastPlatX = 200;
        let lastPlatY = 400;
        while (lastPlatX < 2800) {
            const platX = lastPlatX + Phaser.Math.Between(80, 160); // Saltos horizontais menores

            // Look up terrain height at this specific X to avoid collision
            const terrainAtX = this.terrainHeights[Math.floor(platX / 32)] || 580;

            // Constrain platY to be at least 100px above the floor at its current position
            const maxAllowedY = terrainAtX - 100;
            const minAllowedY = 150; // Don't go off the top of screen

            // Lógica de Salto: Garante altura escalável (Máximo 100px para cima)
            const targetMinY = Math.max(minAllowedY, lastPlatY - 100);
            const targetMaxY = Math.min(maxAllowedY, lastPlatY + 100);

            // If the range is impossible because the ground is too high, 
            // force it to be 100px above that ground.
            const platY = (targetMinY < targetMaxY)
                ? Phaser.Math.Between(targetMinY, targetMaxY)
                : maxAllowedY;

            const platWidth = Phaser.Math.Between(3, 5);

            for (let i = 0; i < platWidth; i++) {
                const px = platX + (i * 32);
                this.platforms.create(px, platY, 'brick');

                if (Math.random() < 0.3) {
                    this.coins.create(px, platY - 40, 'coin').setBounceY(0.4);
                }
            }

            // NEW Smart Enemy type (Green Shell)
            if (Math.random() < 0.6) {
                const enemy = this.smartEnemies.create(platX + 32, platY - 40, 'smart_enemy');
                enemy.setVelocityX(60); // Slower but smart
                enemy.setBounce(1, 0);
                enemy.setCollideWorldBounds(true);
            }

            lastPlatX = platX + (platWidth * 32);
            lastPlatY = platY;

            // 30% Chance for a Flying Enemy in the gap or above platform
            if (Math.random() < 0.3) {
                const flyY = Phaser.Math.Between(150, 250);
                const flyer = this.flyingEnemies.create(lastPlatX, flyY, 'flying_enemy');
                flyer.body.setAllowGravity(false);
                flyer.setData('startX', lastPlatX); // Store start point for patrol
                flyer.setVelocityX(-100);
                flyer.setBounce(1, 0);
            }
        }

        // Flag at end (Always at a stable position on top of the ground)
        this.flag = this.physics.add.staticSprite(3100, 516, 'flag');
    }

    update() {
        // Horizontal Movement
        if (this.cursors.left.isDown || this.wasd.A.isDown) {
            this.player.setVelocityX(-250);
        } else if (this.cursors.right.isDown || this.wasd.D.isDown) {
            this.player.setVelocityX(250);
        } else {
            this.player.setVelocityX(0);
        }

        // Jump
        const onFloor = this.player.body.touching.down;
        if ((this.cursors.up.isDown || this.cursors.space.isDown || this.wasd.W.isDown) && onFloor) {
            this.player.setVelocityY(-600);
        }

        // Fall in pit logic (Restart when falling below camera)
        if (this.player.y > 580) {
            this.handlePlayerDeath();
        }

        // Smart Enemy AI: Inverte se chegar no fim da plataforma (Casco Verde)
        this.smartEnemies.getChildren().forEach(enemy => {
            // Bateu em parede/obstáculo
            if (enemy.body.blocked.left || enemy.body.touching.left) enemy.setVelocityX(60);
            if (enemy.body.blocked.right || enemy.body.touching.right) enemy.setVelocityX(-60);

            // Verifica se o inimigo já tocou o chão alguma vez
            if (enemy.body.touching.down) {
                enemy.setData('landed', true);
            }

            // Se ele já pousou e está prestes a cair da borda:
            if (enemy.getData('landed') && !enemy.body.touching.down && enemy.body.velocity.y > 0) {
                // Inverte a direção horizontal
                const currentVel = enemy.body.velocity.x;
                enemy.setVelocityX(currentVel * -1);

                // Move o inimigo um pouco para "dentro" da plataforma para evitar queda contínua
                enemy.x += (currentVel > 0 ? -4 : 4);

                // Anula a velocidade vertical de queda sem dar "nudge" para cima (previne voar)
                enemy.setVelocityY(0);
            }
        });

        // Flying Enemy AI: Horizontal movement with bounds
        this.flyingEnemies.getChildren().forEach(flyer => {
            if (flyer.x < flyer.getData('startX') - 200) flyer.setVelocityX(100);
            if (flyer.x > flyer.getData('startX') + 200) flyer.setVelocityX(-100);
            // Simpler bounds check using world bounds
            if (flyer.body.blocked.left || flyer.x < 50) flyer.setVelocityX(100);
            if (flyer.body.blocked.right || flyer.x > 3150) flyer.setVelocityX(-100);
        });

        // Enemy AI behavior: Evita que caiam das plataformas flutuantes
        this.enemies.getChildren().forEach(enemy => {
            if (enemy.body.blocked.left || enemy.body.touching.left) enemy.setVelocityX(80);
            if (enemy.body.blocked.right || enemy.body.touching.right) enemy.setVelocityX(-80);

            if (enemy.y > 600) enemy.destroy();
        });
    }

    handlePlayerDeath() {
        lives--;
        if (lives <= 0) {
            this.scene.start('GameOverScene');
        } else {
            // Reinicia a cena para gerar nova fase e resetar posição
            this.scene.restart();
        }
    }

    collectCoin(player, coin) {
        coin.disableBody(true, true);
        score += 10;
        this.scoreText.setText(`Moedas: ${score}`);

        // Juice: Particle effect
        const emitter = this.add.particles(0, 0, 'particle', {
            x: coin.x,
            y: coin.y,
            speed: { min: -100, max: 100 },
            gravityY: 200,
            scale: { start: 1, end: 0 },
            lifespan: 500,
            quantity: 5
        });
        this.time.delayedCall(500, () => emitter.destroy());
    }

    handleEnemyCollision(player, enemy) {
        if (player.body.touching.down && enemy.body.touching.up) {
            // Jump on head
            enemy.disableBody(true, true);
            player.setVelocityY(-300);
            score += 50;
            this.scoreText.setText(`Moedas: ${score}`);
        } else {
            // Hit from side
            this.die();
        }
    }

    die() {
        lives--;
        if (lives <= 0) {
            this.scene.start('GameOverScene');
        } else {
            this.livesText.setText(`Vidas: ${lives}`);
            this.player.setPosition(100, 450);
            this.cameras.main.shake(250, 0.01);
        }
    }

    winGame() {
        this.scene.start('VictoryScene');
    }
}

// --- SCENE: GAME OVER ---
class GameOverScene extends Phaser.Scene {
    constructor() { super('GameOverScene'); }
    create() {
        const { width, height } = this.scale;

        // Dark overlay
        this.add.rectangle(width / 2, height / 2, width, height, 0x000000, 0.85);

        // Title
        const title = this.add.text(width / 2, height / 2 - 80, 'GAME OVER', {
            fontFamily: 'Outfit',
            fontSize: '80px',
            fill: '#e94560',
            fontWeight: '900',
            stroke: '#ffffff',
            strokeThickness: 6
        }).setOrigin(0.5);
        title.setShadow(4, 4, 'rgba(0,0,0,0.5)', 5);

        // Score
        this.add.text(width / 2, height / 2 + 20, `PONTOS: ${score}`, {
            fontFamily: 'Outfit',
            fontSize: '32px',
            fill: '#ffffff',
            fontWeight: 'bold'
        }).setOrigin(0.5);

        // Retry Button
        const btnContainer = this.add.container(width / 2, height / 2 + 120);
        const btnBg = this.add.graphics();
        btnBg.fillStyle(0x4ecca3, 1);
        btnBg.fillRoundedRect(-140, -30, 280, 60, 10);

        const btnText = this.add.text(0, 0, 'TENTAR NOVAMENTE', {
            fontFamily: 'Outfit',
            fontSize: '24px',
            fill: '#1a1a2e',
            fontWeight: 'bold'
        }).setOrigin(0.5);

        btnContainer.add([btnBg, btnText]);
        btnContainer.setSize(280, 60).setInteractive({ useHandCursor: true });

        btnContainer.on('pointerover', () => btnContainer.setScale(1.05));
        btnContainer.on('pointerout', () => btnContainer.setScale(1.0));
        btnContainer.on('pointerdown', () => this.scene.start('MenuScene'));
    }
}

// --- SCENE: VICTORY ---
class VictoryScene extends Phaser.Scene {
    constructor() { super('VictoryScene'); }
    create() {
        const { width, height } = this.scale;

        // Victory Background
        const bg = this.add.graphics();
        bg.fillGradientStyle(0x1a1a2e, 0x1a1a2e, 0x4ecca3, 0x4ecca3, 1);
        bg.fillRect(0, 0, width, height);

        // Title
        const title = this.add.text(width / 2, height / 2 - 80, 'VOCÊ VENCEU!', {
            fontFamily: 'Outfit',
            fontSize: '80px',
            fill: '#ffffff',
            fontWeight: '900',
            stroke: '#4ecca3',
            strokeThickness: 10
        }).setOrigin(0.5);
        title.setShadow(5, 5, 'rgba(0,0,0,0.3)', 10);

        // Final Score
        this.add.text(width / 2, height / 2 + 20, `PONTUAÇÃO FINAL: ${score}`, {
            fontFamily: 'Outfit',
            fontSize: '32px',
            fill: '#ffffff',
            fontWeight: 'bold'
        }).setOrigin(0.5);

        // Restart Button
        const btnContainer = this.add.container(width / 2, height / 2 + 120);
        const btnBg = this.add.graphics();
        btnBg.fillStyle(0xffffff, 1);
        btnBg.fillRoundedRect(-120, -30, 240, 60, 10);

        const btnText = this.add.text(0, 0, 'JOGAR DE NOVO', {
            fontFamily: 'Outfit',
            fontSize: '24px',
            fill: '#1a1a2e',
            fontWeight: 'bold'
        }).setOrigin(0.5);

        btnContainer.add([btnBg, btnText]);
        btnContainer.setSize(240, 60).setInteractive({ useHandCursor: true });

        btnContainer.on('pointerover', () => btnContainer.setScale(1.05));
        btnContainer.on('pointerout', () => btnContainer.setScale(1.0));
        btnContainer.on('pointerdown', () => this.scene.start('MenuScene'));

        // Celebration particles
        this.add.particles(0, 0, 'particle', {
            x: { min: 0, max: 800 },
            y: 0,
            speedY: { min: 200, max: 400 },
            scale: { start: 1, end: 0 },
            lifespan: 2000,
            frequency: 100,
            tint: [0x4ecca3, 0xffd700, 0xffffff]
        });
    }
}

// --- INITIALIZATION ---
const game = new Phaser.Game(config);
game.scene.add('BootScene', BootScene);
game.scene.add('MenuScene', MenuScene);
game.scene.add('PlayScene', PlayScene);
game.scene.add('GameOverScene', GameOverScene);
game.scene.add('VictoryScene', VictoryScene);
game.scene.start('BootScene');
