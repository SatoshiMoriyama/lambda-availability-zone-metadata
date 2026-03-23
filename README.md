# lambda-availability-zone-metadata

AWS Lambda の Metadata API で AZ 情報を取得する方法を検証するプロジェクトです。
直接 API を呼び出す方法と、Powertools for AWS Lambda を使う方法の 2 パターンで試しています。

## 構成

- `blog_content/` - ブログ記事の Markdown ファイル
- `packages/lambda-az-metadata/` - Lambda 関数のソースコード（直接呼び出し版 / Powertools 版）
- `packages/cdk/` - AWS CDK プロジェクト（デプロイ用）

## セットアップ

```bash
pnpm install
```

## コマンド

```bash
# Markdown の lint
pnpm lint

# Markdown の lint（自動修正）
pnpm lint:fix

# コードの lint
pnpm code:lint

# コードの lint（自動修正）
pnpm code:fix

# CDK デプロイ
pnpm cdk:deploy

# CDK スタック削除
pnpm cdk:destroy
```
