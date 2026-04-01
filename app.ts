import * as cdk from 'aws-cdk-lib';
import { BedrockSummarizerStack } from './lib/stack';

const app = new cdk.App();
new BedrockSummarizerStack(app, 'BedrockSummarizer');
