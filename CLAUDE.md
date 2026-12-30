# Правила проекта ui-lab

Эти правила дополняют общие правила (~/.claude/CLAUDE.md) и имеют приоритет над ними в этом проекте.

## Стек
- Vite + React + TypeScript + Tailwind CSS v4 (плагин @tailwindcss/vite)
- Radix Slot для asChild

## Компоненты
- Компоненты лежат в `src/ui`
- Имена файлов маленькими буквами через дефис: `button.tsx`, `icon-button.tsx`
- Имя самого компонента в коде остаётся PascalCase: `export const Button`

## Токены
- `tokens.json` пока нет — не искать его и не создавать без запроса
- Цвета временно объявлены в `src/index.css` в блоке `@theme` (`--color-*`)
- В компонентах использовать только эти токены через классы Tailwind (`bg-primary`, `text-on-primary`), а не коды цветов
- Пайплайн токенов (tokens.json → CSS-переменные) появится позже
