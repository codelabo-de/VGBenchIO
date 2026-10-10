/*!
 * VGBench IO v1.0.0
 * Lightweight Web Performance Library
 * Author: VGBench Project leader
 * License: MIT
 */

(function (global) {
    "use strict";

    if (global.VGBenchIO) {
        console.warn("[VGBench IO] Already initialized.");
        return;
    }

    const VERSION = "1.0.0";

    const config = {
        lazyImages: true,
        reduceAnimations: false,
        monitorPerformance: true
    };

    const stats = {
        startedAt: performance.now(),
        optimizedImages: 0
    };

    // 画像の遅延読み込み
    function optimizeImages(root = document) {
        const images = root.querySelectorAll("img");

        images.forEach(function (img) {
            if (!img.hasAttribute("loading")) {
                img.loading = "lazy";
                stats.optimizedImages++;
            }
        });
    }

    // アニメーションを抑制
    function setReducedAnimations(enabled) {
        const id = "vgbio-reduced-motion";

        let style = document.getElementById(id);

        if (enabled && !style) {
            style = document.createElement("style");
            style.id = id;
            style.textContent = `
                @media (prefers-reduced-motion: no-preference) {
                    *,
                    *::before,
                    *::after {
                        scroll-behavior: auto !important;
                        animation-duration: 0.01ms !important;
                        animation-iteration-count: 1 !important;
                        transition-duration: 0.01ms !important;
                    }
                }
            `;

            document.head.appendChild(style);
        } else if (!enabled && style) {
            style.remove();
        }

        config.reduceAnimations = enabled;
    }

    // パフォーマンス情報
    function getPerformance() {
        const navigation =
            performance.getEntriesByType("navigation")[0];

        return {
            version: VERSION,
            pageLoadTime: navigation
                ? navigation.loadEventEnd
                : null,
            domReadyTime: navigation
                ? navigation.domContentLoadedEventEnd
                : null,
            optimizedImages: stats.optimizedImages,
            elapsedTime: performance.now() - stats.startedAt
        };
    }

    // 初期化
    function init(options = {}) {
        Object.assign(config, options);

        if (config.lazyImages) {
            optimizeImages();
        }

        if (config.reduceAnimations) {
            setReducedAnimations(true);
        }

        console.log(
            `%cVGBench IO v${VERSION}`,
            "color:#38bdf8;font-weight:bold;font-size:14px"
        );

        if (config.monitorPerformance) {
            global.addEventListener("load", function () {
                console.table(getPerformance());
            }, { once: true });
        }

        return api;
    }

    const api = {
        version: VERSION,
        init,
        optimizeImages,
        setReducedAnimations,
        getPerformance,

        getConfig() {
            return { ...config };
        }
    };

    global.VGBenchIO = api;

})(window);
