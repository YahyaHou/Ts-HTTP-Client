# Ts HTTP Client

Ts HTTP Client is a CLI tool for simulating HTTP requests. It supports HTTP methods such as GET, POST, PUT, DELETE, PATCH, OPTIONS, and HEAD.

## Installation

1. Clone the repository:

   ```shell
   git clone <repo>
   ```

2. Build the project:
   ```shell
   cd project
   npm run build
   ```

## Usage

```shell
node dist/main.js -m [method] -b [body] -H [headers] -u [URL] -o [OUTPUT]
```

## Examples

1- Send an HTTP GET request:

```bash
  node dist/main.js -m GET --url <website url>
```

2- Send an HTTP POST request:

```bash
  node dist/main.js -m POST -u <website url> -b '{"hello":"world","foo":"bar"}'
```

3- Send an HTTP POST request with headers:

```bash
  node dist/main.js -m POST -u <website url> -H "Content-Type: application/json" -b '{"hello":"world","foo":"bar"}'
```

4- Send an HTTP DELETE request:

```bash
    node dist/main.js -m DELETE -u <website url>
```

5- Send an HTTP GET request and save results to output file:

```bash
    node dist/main.js -m GET --url <website url> -o file.json
```

6- You can use `--help` arg to get a helpful message explaining how to use this tool.

## License

This project is licensed under the MIT Lisence.
