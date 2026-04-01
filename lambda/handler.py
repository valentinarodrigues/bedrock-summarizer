import json
import os
import boto3

bedrock = boto3.client('bedrock-runtime')


def handler(event, context):
    body = json.loads(event.get('body', '{}'))
    text = body.get('text', '')

    if not text:
        return {'statusCode': 400, 'body': json.dumps({'error': 'Missing "text" field'})}

    response = bedrock.invoke_model(
        modelId=os.environ['MODEL_ID'],
        body=json.dumps({
            'anthropic_version': 'bedrock-2023-05-31',
            'max_tokens': 300,
            'messages': [
                {
                    'role': 'user',
                    'content': f'Summarize this in 2-3 sentences:\n\n{text}',
                }
            ],
        }),
    )

    result = json.loads(response['body'].read())
    summary = result['content'][0]['text']

    return {
        'statusCode': 200,
        'headers': {'Content-Type': 'application/json'},
        'body': json.dumps({'summary': summary}),
    }
