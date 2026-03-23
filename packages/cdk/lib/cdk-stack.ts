import { Runtime } from 'aws-cdk-lib/aws-lambda';
import { NodejsFunction } from 'aws-cdk-lib/aws-lambda-nodejs';
import * as cdk from 'aws-cdk-lib/core';
import type { Construct } from 'constructs';
import * as path from 'node:path';

const LAMBDA_AZ_METADATA_DIR = path.join(__dirname, '../../lambda-az-metadata');

export class LambdaAvailabilityZoneMetadataStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    const powertoolsFn = new NodejsFunction(this, 'AzMetadataPowertools', {
      entry: path.join(LAMBDA_AZ_METADATA_DIR, 'handler-powertools.ts'),
      handler: 'handler',
      runtime: Runtime.NODEJS_22_X,
      timeout: cdk.Duration.seconds(10),
    });

    const directFn = new NodejsFunction(this, 'AzMetadataDirect', {
      entry: path.join(LAMBDA_AZ_METADATA_DIR, 'handler-direct.ts'),
      handler: 'handler',
      runtime: Runtime.NODEJS_22_X,
      timeout: cdk.Duration.seconds(10),
    });

    new cdk.CfnOutput(this, 'AzMetadataPowertoolsFunctionArn', {
      value: powertoolsFn.functionArn,
    });

    new cdk.CfnOutput(this, 'AzMetadataDirectFunctionArn', {
      value: directFn.functionArn,
    });
  }
}
