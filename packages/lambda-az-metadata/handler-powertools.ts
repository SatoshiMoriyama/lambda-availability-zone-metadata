import { getMetadata } from '@aws-lambda-powertools/commons/utils/metadata';

export const handler = async () => {
  const metadata = await getMetadata();

  return {
    statusCode: 200,
    body: JSON.stringify({
      method: 'powertools',
      metadata,
    }),
  };
};
