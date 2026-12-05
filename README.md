# Вычислитель отличий (JS)

[![Hexlet Check](https://github.com/vladagamova35-droid/frontend-project-46/actions/workflows/hexlet-check.yml/badge.svg)](https://github.com/vladagamova35-droid/frontend-project-46/actions/workflows/hexlet-check.yml)

Узнаете, как создавать cli приложения, парсить и форматировать данные в json, yaml. Научитесь проектировать архитектуру приложений. А также писать unit-тесты.

Учебный проект Хекслета: https://ru.hexlet.io/programs/frontend
Как это должно работать: https://asciinema.org/a/Pe6QypnLEmFWssNAjCOJN1iii

## Стек

- JavaScript

## Установка

<!-- Опишите установку: клонирование, зависимости, переменные окружения -->

```bash
git clone https://github.com/vladagamova35-droid/frontend-project-46.git
cd frontend-project-46
```

## Использование

Сравнение двух плоских YAML-файлов

```bash
gendiff filepath1.yml filepath2.yml
```

```text
{
    - follow: false
    host: hexlet.io
    - proxy: 123.234.53.22
    - timeout: 50
    + timeout: 20
    + verbose: true
}
```

 https://asciinema.org/connect/b69a2038-3b59-48ca-929e-e71e77f17e7f

 plain  https://asciinema.org/connect/b69a2038-3b59-48ca-929e-e71e77f17e7f
 
---

<details>
<summary>Автоматические тесты Хекслета</summary>

Тесты запускаются на каждый коммит. За запуск отвечает файл `.github/workflows/hexlet-check.yml` — не удаляйте и не переименовывайте ни его, ни репозиторий.

</details>

## О Хекслете

[Хекслет](https://ru.hexlet.io/) — школа программирования: авторские программы обучения с практикой, поддержкой наставников и реальными проектами, которые остаются в резюме. Этот репозиторий — один из таких проектов.
