# bedrock-summarizer

A text summarizer REST API built with AWS Bedrock (Claude 3 Haiku) and AWS CDK.

**Architecture:** API Gateway → Lambda → Bedrock

## Prerequisites

- AWS account with Bedrock model access enabled for `anthropic.claude-3-haiku-20240307-v1:0`
- Node.js 18+
- AWS CLI configured

## Setup

```bash
npm install
npx cdk bootstrap
npx cdk deploy
```

The deployed API URL is printed in the stack output.

## Usage

```bash
curl -X POST https://<api-id>.execute-api.<region>.amazonaws.com/prod/summarize \
  -H 'Content-Type: application/json' \
  -d '{"text": "Your long text here..."}'
```

**Response:**
```json
{
  "summary": "A concise 2-3 sentence summary of your text."
}
```

## Enable Bedrock Model Access

1. Go to AWS Console → Bedrock → Model access
2. Request access for **Claude 3 Haiku**
3. Wait for approval (usually instant)

## Cleanup

```bash
npx cdk destroy
```
