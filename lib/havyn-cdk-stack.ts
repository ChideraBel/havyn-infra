import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
import * as sns from 'aws-cdk-lib/aws-sns';
import * as snsSubs from 'aws-cdk-lib/aws-sns-subscriptions';
import { Vpc, SubnetType } from "aws-cdk-lib/aws-ec2";

const ADMIN_PHONE_NUMBER = '+17736273670';

export class HavynCdkStack extends cdk.Stack {

  public readonly adminAlertsTopicArn: string;

  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // Create the admin alerts topic
    const adminAlertsTopic = new sns.Topic(this, "AdminAlertsTopic", {
      displayName: "Havyn Admin Alerts",
      topicName: "havyn-admin-alerts",
    });

    adminAlertsTopic.addSubscription(
      new snsSubs.SmsSubscription(ADMIN_PHONE_NUMBER)
    );
    
    adminAlertsTopic.addSubscription(
      new snsSubs.EmailSubscription("beluonwuc@icloud.com")
    )
    this.adminAlertsTopicArn = adminAlertsTopic.topicArn;

    const vpc = new Vpc(this, "HavynVpc", {
      natGateways: 1,
      subnetConfiguration: [
        {
          cidrMask: 24,
          name: "public",
          subnetType: SubnetType.PUBLIC,
        },
        {
          cidrMask: 24,
          name: "private",
          subnetType: SubnetType.PRIVATE_WITH_EGRESS,
        }
      ]
    });
  }
}
