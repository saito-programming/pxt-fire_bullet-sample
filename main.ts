namespace FireBulletManager {
    
    export function fireBullet(playerSprite: Sprite, bulletImage: Image, vx: number) {
        let bullet = sprites.create(bulletImage, SpriteKind.Projectile)
        bullet.setPosition(playerSprite.x, playerSprite.y)
        bullet.vx = vx
        bullet.setFlag(SpriteFlag.DestroyOnWall, true)
    }
}
