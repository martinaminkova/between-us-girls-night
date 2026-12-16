BETWEEN US – GIRLS' NIGHT

Съдържание:
- index.html: структура на играта
- style.css: дизайн и адаптация за телефон
- app.js: избор на категории, разбъркване и теглене без повторение
- cards/01.png ... cards/60.png: оригиналните карти от Canva

ЛОКАЛНО ТЕСТВАНЕ:
Отвори index.html в браузър. За публикуване използвай GitHub Pages.

ПУБЛИКУВАНЕ В GITHUB PAGES:
1. Влез в https://github.com и създай безплатен акаунт или влез в съществуващ.
2. Натисни New repository.
3. Име: between-us-girls-night
4. Избери Public и Create repository.
5. В repository избери Add file > Upload files.
6. Разархивирай този ZIP на компютъра си. Плъзни index.html, style.css, app.js, README.txt и папката cards в GitHub страницата.
7. Натисни Commit changes.
8. Отвори Settings > Pages.
9. В Build and deployment избери Deploy from a branch.
10. Избери branch main и folder /(root), после Save.
11. След публикуването GitHub ще покаже адреса на играта в Settings > Pages.

Бележка: GitHub Pages е безплатен за публични repositories. Играта в тази версия не събира лични данни и не обработва плащания.

#playing-card {
  transition:
    transform 0.35s ease,
    opacity 0.35s ease,
    filter 0.35s ease;
  transform-origin: center;
  backface-visibility: hidden;
}

#playing-card.card-flipping {
  transform: perspective(1000px) rotateY(90deg) scale(0.94);
  opacity: 0;
  filter: blur(2px);
}
