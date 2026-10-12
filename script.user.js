// ==UserScript==
// @name         nude-moon helper
// @namespace    https://github.com/drpxqq/nudemoonhelper
// @version      1.1
// @description  test
// @author       drpxqq
// @include      /^https?:\/\/g\.nude-moon\.fun\/\d+-[^/]*online[^/]*/
// @grant        GM_setValue
// @grant        GM_getValue
// ==/UserScript==

(function() {
    'use strict';
    const savedWidth = GM_getValue("mangaWidth", "99");
    const style = document.createElement('style');
    style.innerHTML = `
        center > div > img.border {
            width: ${savedWidth}% !important;
            max-width: 100% !important;
            height: auto !important;
            transition: width 0.1s ease;
        }
        #manga-rescaler-ui {
            position: fixed;
            top: 10px;
            right: 10px;
            background: rgba(30, 30, 30, 0.9);
            color: #fff;
            padding: 10px;
            border-radius: 5px;
            z-index: 999999;
            font-family: sans-serif;
            font-size: 12px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.5);
            display: flex;
            align-items: center;
            gap: 8px;
        }
        #manga-rescaler-ui input[type="range"] {
            cursor: pointer;
        }
    `;
    document.head.appendChild(style);
    const ui = document.createElement('div');
    ui.id = 'manga-rescaler-ui';
    ui.innerHTML = `
        <label for="manga-slider">Размер:</label>
        <input type="range" id="manga-slider" min="30" max="100" value="${savedWidth}">
        <span id="manga-val">${savedWidth}%</span>
    `;
    document.body.appendChild(ui);

    const slider = document.getElementById('manga-slider');
    const valDisplay = document.getElementById('manga-val');

    function updateWidth(value) {
        valDisplay.textContent = value + '%';
        const images = document.querySelectorAll('center > div > img.border');
        images.forEach(img => {
            img.style.setProperty('width', `${value}%`, 'important');
        });
        GM_setValue("mangaWidth", value);
    }

    slider.addEventListener('input', (e) => {
        updateWidth(e.target.value);
    });

    slider.addEventListener('change', () => slider.blur());
    slider.addEventListener('mouseup', () => slider.blur());

    slider.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
            slider.blur();
        }
    });

    window.addEventListener('load', () => updateWidth(slider.value));
})();
