import * as cdk from 'aws-cdk-lib';
import { Template } from 'aws-cdk-lib/assertions';
import { LambdaAvailabilityZoneMetadataStack } from '../lib/cdk-stack';

describe('CdkStack', () => {
  test('スナップショットテスト', () => {
    const app = new cdk.App();
    const stack = new LambdaAvailabilityZoneMetadataStack(app, 'TestStack');
    const template = Template.fromStack(stack);

    expect(template.toJSON()).toMatchSnapshot();
  });
});
