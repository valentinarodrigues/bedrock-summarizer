import * as cdk from 'aws-cdk-lib';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import * as apigw from 'aws-cdk-lib/aws-apigateway';
import * as iam from 'aws-cdk-lib/aws-iam';

export class BedrockSummarizerStack extends cdk.Stack {
  constructor(scope: cdk.App, id: string) {
    super(scope, id);

    const fn = new lambda.Function(this, 'SummarizerFn', {
      runtime: lambda.Runtime.PYTHON_3_12,
      handler: 'handler.handler',
      code: lambda.Code.fromAsset('lambda'),
      timeout: cdk.Duration.seconds(30),
      environment: {
        MODEL_ID: 'anthropic.claude-3-haiku-20240307-v1:0',
      },
    });

    // Grant Bedrock invoke access
    fn.addToRolePolicy(new iam.PolicyStatement({
      actions: ['bedrock:InvokeModel'],
      resources: ['arn:aws:bedrock:*::foundation-model/anthropic.claude-3-haiku-20240307-v1:0'],
    }));

    const api = new apigw.RestApi(this, 'SummarizerApi');
    api.root
      .addResource('summarize')
      .addMethod('POST', new apigw.LambdaIntegration(fn));

    new cdk.CfnOutput(this, 'ApiUrl', { value: api.url });
  }
}
