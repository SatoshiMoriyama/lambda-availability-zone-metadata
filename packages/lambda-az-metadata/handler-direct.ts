const METADATA_ENDPOINT_PATH = '/2026-01-15/metadata/execution-environment';

let cachedMetadata: Record<string, unknown> | undefined;

export const handler = async () => {
  if (!cachedMetadata) {
    const metadataApi = process.env.AWS_LAMBDA_METADATA_API;
    const metadataToken = process.env.AWS_LAMBDA_METADATA_TOKEN;

    if (!metadataApi || !metadataToken) {
      throw new Error(
        'AWS_LAMBDA_METADATA_API and AWS_LAMBDA_METADATA_TOKEN environment variables are required',
      );
    }

    const url = `http://${metadataApi}${METADATA_ENDPOINT_PATH}`;
    const res = await fetch(url, {
      headers: { Authorization: `Bearer ${metadataToken}` },
    });

    if (!res.ok) {
      throw new Error(`Metadata API returned ${res.status}: ${res.statusText}`);
    }

    cachedMetadata = (await res.json()) as Record<string, unknown>;
  }

  return {
    statusCode: 200,
    body: JSON.stringify({
      method: 'direct',
      metadata: cachedMetadata,
    }),
  };
};
