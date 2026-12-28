//% block="弾発射管理" color="#FF6B2B" icon="\uf05b"
namespace FireBulletManager {
    
    //% block="$playerSprite から弾 $bulletImage=screen_image_picker を速度(x) $vx で発射"
    //% playerSprite.shadow=variables_get
    //% bulletImage.shadow=screen_image_picker
    //% vx.defl=80
    export function fireBullet(playerSprite: Sprite, bulletImage: Image, vx: number) {
        let bullet = sprites.create(bulletImage, SpriteKind.Projectile)
        bullet.setPosition(playerSprite.x, playerSprite.y)
        bullet.vx = vx
        bullet.setFlag(SpriteFlag.DestroyOnWall, true)
    }
}
