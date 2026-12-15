import { useEffect, useRef } from 'react'
import preview from '../assets/Toyota_preview.png'
import movie from '../assets/Toyota_preview_video.mp4'

// Ограничиваем прогресс: 0 — начало движения, 1 — конец приближения.
function getProgress(distance, length) {
    if (distance <= 0 || length <= 0) {
        return 0
    }

    return Math.min(distance / length, 1)
}

// Первый экран главной. При прокрутке фотография плавно сменяется видео.
export default function HomeBanner() {
    const bannerRef = useRef(null)
    const frameRef = useRef(null)
    const videoRef = useRef(null)

    // Меняем масштаб без повторной отрисовки React на каждом шаге прокрутки.
    useEffect(function setupBanner() {
        const banner = bannerRef.current
        const video = videoRef.current
        const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
        let frame = null
        let active = false

        // Запускаем ролик только пока баннер виден. Если браузер запретил
        // воспроизведение, на экране остаётся исходная фотография.
        function setPlayback(shouldPlay) {
            if (active === shouldPlay) {
                return
            }

            active = shouldPlay
            if (active) {
                video.play().catch(hideVideo)
            } else {
                video.pause()
                hideVideo()
            }
        }

        // Ждём начала воспроизведения, чтобы не показать пустой кадр.
        function showVideo() {
            if (active) {
                video.classList.add('is-playing')
            }
        }

        // Возвращаем фотографию при остановке или ошибке загрузки.
        function hideVideo() {
            video.classList.remove('is-playing')
        }

        // Разница высот — путь, на котором фотография закреплена на экране.
        function updateBanner() {
            frame = null
            const bounds = banner.getBoundingClientRect()
            const distance = -bounds.top
            const frameHeight = frameRef.current.offsetHeight
            const length = banner.offsetHeight - frameHeight
            const progress = getProgress(distance, length)
            const visible = bounds.bottom > 0 && distance > 0

            setPlayback(visible && !motion.matches && !document.hidden)

            // На широком экране поднимаем колесо в поле зрения.
            const extraHeight = Math.max(0, frameHeight - window.innerHeight)
            const lift = Math.min(extraHeight * 0.8, frameHeight * 0.4) * progress

            // Когда рамка уходит вверх, машина немного задерживается за её краем.
            const exit = getProgress(distance - length, frameHeight)
            const delay = exit * video.offsetHeight * 0.42

            banner.style.setProperty('--progress', progress)
            banner.style.setProperty('--shift', (delay - lift) + 'px')
        }

        // Несколько событий прокрутки объединяем в одно обновление кадра.
        function requestUpdate() {
            if (frame === null) {
                frame = requestAnimationFrame(updateBanner)
            }
        }

        video.addEventListener('playing', showVideo)
        video.addEventListener('error', hideVideo)
        window.addEventListener('scroll', requestUpdate, { passive: true })
        window.addEventListener('resize', requestUpdate)
        motion.addEventListener('change', requestUpdate)
        document.addEventListener('visibilitychange', requestUpdate)
        updateBanner()

        // При переходе на другую страницу останавливаем ролик и убираем обработчики.
        return function cleanupBanner() {
            cancelAnimationFrame(frame)
            video.pause()
            video.removeEventListener('playing', showVideo)
            video.removeEventListener('error', hideVideo)
            window.removeEventListener('scroll', requestUpdate)
            window.removeEventListener('resize', requestUpdate)
            motion.removeEventListener('change', requestUpdate)
            document.removeEventListener('visibilitychange', requestUpdate)
        }
    }, [])

    return (
        <section className="bloc-1" ref={bannerRef}>
            <div className="banner-frame" ref={frameRef}>
                <div className="banner-scene">
                    <img
                        src={preview}
                        alt="Спортивный автомобиль Toyota"
                        width="2752" height="1536" className="img-toyota-preview"
                    />
                    <video
                        ref={videoRef}
                        className="banner-video"
                        src={movie}
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        aria-hidden="true"
                    />
                </div>
            </div>
        </section>
    )
}
