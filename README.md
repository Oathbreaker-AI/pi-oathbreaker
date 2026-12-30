# Oathbreaker AI for Pi

Run [Pi](https://pi.dev), the terminal coding agent, on [Oathbreaker AI](https://oathbreaker.ai/?utm_source=github&utm_medium=readme&utm_campaign=pi-oathbreaker)'s abliterated models: GLM-5.4, GLM-5.3, Kimi K3.1 Pro, DeepSeek V4.1 Flash, Qwen4, Hy4.1 Flash and Muse Glimmer 1.5. One API key, prepaid credit, and up to 1,048,576 tokens of context.

## Install

```sh
pi install git:github.com/Oathbreaker-AI/pi-oathbreaker
```

Then set your key in the terminal you start Pi from. The hidden prompt keeps it out of your shell history.

```sh
printf 'Oathbreaker API key: '; read -rs OATHBREAKER_API_KEY; export OATHBREAKER_API_KEY; printf '\n'
pi --model oathbreaker/oathbreaker-glm-5.4
```

No key yet? [Create an account](https://oathbreaker.ai/sign-up?utm_source=github&utm_medium=readme&utm_campaign=pi-oathbreaker), add credit, and create a key in [your console](https://oathbreaker.ai/dashboard?utm_source=github&utm_medium=readme&utm_campaign=pi-oathbreaker). You can also run `/login` in Pi, choose **Oathbreaker AI**, and paste the key there.

Send one short request to check the connection:

```sh
pi --model oathbreaker/oathbreaker-glm-5.4 -p "Reply with OK"
```

## Models

Switch with `/model`. Prices are in USD per million tokens.

| Model | Good for | Context | Images | Input | Cached | Output |
|---|---|---:|---|---:|---:|---:|
| [`oathbreaker-glm-5.4`](https://oathbreaker.ai/models/glm-5-4-abliterated?utm_source=github&utm_medium=readme&utm_campaign=pi-oathbreaker) | Long coding and agent tasks | 1,048,576 | Yes | $3.00 | $0.30 | $4.00 |
| [`oathbreaker-glm-5.3`](https://oathbreaker.ai/models/glm-5-3-abliterated?utm_source=github&utm_medium=readme&utm_campaign=pi-oathbreaker) | Everyday coding | 1,048,576 | Text | $3.00 | $0.30 | $4.00 |
| [`oathbreaker-glm-5.3-flash`](https://oathbreaker.ai/models/glm-5-3-flash-abliterated?utm_source=github&utm_medium=readme&utm_campaign=pi-oathbreaker) | Quick, low-cost tasks | 1,048,576 | Yes | $0.40 | $0.05 | $1.20 |
| [`oathbreaker-deepseek-v4.1-flash-1214`](https://oathbreaker.ai/models/deepseek-v4-1-flash-1214-abliterated?utm_source=github&utm_medium=readme&utm_campaign=pi-oathbreaker) | Agents at low token prices | 1,048,576 | Yes | $0.40 | $0.05 | $1.20 |
| `oathbreaker-deepseek-v4.1-flash-fast` | A faster DeepSeek route | 1,048,576 | Yes | $0.50 | $0.05 | $1.50 |
| [`oathbreaker-kimi-k3.1-pro`](https://oathbreaker.ai/models/kimi-k3-1-pro-abliterated?utm_source=github&utm_medium=readme&utm_campaign=pi-oathbreaker) | The hardest problems | 524,288 | Yes | $4.50 | $0.45 | $7.00 |
| [`oathbreaker-qwen4-35b-a3b`](https://oathbreaker.ai/models/qwen4-35b-a3b-abliterated?utm_source=github&utm_medium=readme&utm_campaign=pi-oathbreaker) | Background and bulk work | 524,288 | Yes | $0.16 | $0.02 | $0.48 |
| [`oathbreaker-hy4.1-flash`](https://oathbreaker.ai/models/hy4-1-flash-abliterated?utm_source=github&utm_medium=readme&utm_campaign=pi-oathbreaker) | Everyday work at the lowest price | 356,882 | Text | $0.16 | $0.02 | $0.48 |
| [`oathbreaker-muse-glimmer-1.5`](https://oathbreaker.ai/models/muse-glimmer-1-5-abliterated?utm_source=github&utm_medium=readme&utm_campaign=pi-oathbreaker) | Agent loops and coding at the lowest price | 131,072 | Text, images | $0.16 | $0.02 | $0.48 |

The [pricing page](https://oathbreaker.ai/pricing?utm_source=github&utm_medium=readme&utm_campaign=pi-oathbreaker) has the current prices, and members pay less.

## What it sets up

- **A list that stays current.** Opening `/model` reads Oathbreaker's public model list, so a new model or price appears without updating this package. Pi saves the list for the next session.
- **Session costs.** Pi's footer shows what each session costs, cached input included.
- **Screenshots.** Attach an image with `@screenshot.png` or let a tool return one. Images are sized down before they are sent, so a long session can hold many of them.
- **Reasoning levels.** `/thinking` offers low, high and max. Low suits most agent work and costs the least.

## Update or remove

```sh
pi update --extensions
pi remove git:github.com/Oathbreaker-AI/pi-oathbreaker
```

## Your key and your code

The package sends requests to `https://oathbreaker.ai/v1` and nowhere else, and reads the key from `OATHBREAKER_API_KEY` or Pi's own login. It has no dependencies. The source is three short files in [`extensions/`](extensions/).

Use the models for lawful work you are authorized to do. The [terms](https://oathbreaker.ai/terms?utm_source=github&utm_medium=readme&utm_campaign=pi-oathbreaker) apply to every request.

## Help

Setup guides for other agents are at [oathbreaker.ai/agents](https://oathbreaker.ai/agents?utm_source=github&utm_medium=readme&utm_campaign=pi-oathbreaker). Account and billing questions go to [support@oathbreaker.ai](mailto:support@oathbreaker.ai), and bugs in this package go in [Issues](https://github.com/Oathbreaker-AI/pi-oathbreaker/issues).
