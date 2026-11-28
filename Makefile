install:
	npm ci

test:
	npx vitest run

lint:
	npx eslint .

test-coverage:
	npx vitest run --coverage