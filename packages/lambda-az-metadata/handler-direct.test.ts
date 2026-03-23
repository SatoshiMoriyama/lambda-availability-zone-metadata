describe('handler-direct', () => {
  const originalEnv = process.env;

  beforeEach(() => {
    jest.resetModules();
    process.env = { ...originalEnv };
    jest.restoreAllMocks();
  });

  afterAll(() => {
    process.env = originalEnv;
  });

  test('should return azId from metadata endpoint', async () => {
    // Given
    process.env.AWS_LAMBDA_METADATA_API = '169.254.100.1:9001';
    process.env.AWS_LAMBDA_METADATA_TOKEN = 'test-token';

    jest.spyOn(global, 'fetch').mockResolvedValue({
      ok: true,
      json: async () => ({ AvailabilityZoneID: 'use1-az1' }),
    } as Response);

    const { handler } = await import('./handler-direct');

    // When
    const result = await handler();

    // Then
    expect(result.statusCode).toBe(200);
    expect(JSON.parse(result.body)).toEqual({
      method: 'direct',
      azId: 'use1-az1',
    });
    expect(global.fetch).toHaveBeenCalledWith(
      'http://169.254.100.1:9001/2026-01-15/metadata/execution-environment',
      { headers: { Authorization: 'Bearer test-token' } },
    );
  });

  test('should throw when environment variables are missing', async () => {
    // Given
    delete process.env.AWS_LAMBDA_METADATA_API;
    delete process.env.AWS_LAMBDA_METADATA_TOKEN;

    const { handler } = await import('./handler-direct');

    // When / Then
    await expect(handler()).rejects.toThrow(
      'AWS_LAMBDA_METADATA_API and AWS_LAMBDA_METADATA_TOKEN environment variables are required',
    );
  });

  test('should throw when metadata API returns error', async () => {
    // Given
    process.env.AWS_LAMBDA_METADATA_API = '169.254.100.1:9001';
    process.env.AWS_LAMBDA_METADATA_TOKEN = 'test-token';

    jest.spyOn(global, 'fetch').mockResolvedValue({
      ok: false,
      status: 500,
      statusText: 'Internal Server Error',
    } as Response);

    const { handler } = await import('./handler-direct');

    // When / Then
    await expect(handler()).rejects.toThrow(
      'Metadata API returned 500: Internal Server Error',
    );
  });

  test('should throw when AvailabilityZoneID is missing from response', async () => {
    // Given
    process.env.AWS_LAMBDA_METADATA_API = '169.254.100.1:9001';
    process.env.AWS_LAMBDA_METADATA_TOKEN = 'test-token';

    jest.spyOn(global, 'fetch').mockResolvedValue({
      ok: true,
      json: async () => ({}),
    } as Response);

    const { handler } = await import('./handler-direct');

    // When / Then
    await expect(handler()).rejects.toThrow(
      'AvailabilityZoneID not found in metadata response',
    );
  });

  test('should cache metadata across invocations', async () => {
    // Given
    process.env.AWS_LAMBDA_METADATA_API = '169.254.100.1:9001';
    process.env.AWS_LAMBDA_METADATA_TOKEN = 'test-token';

    const fetchSpy = jest.spyOn(global, 'fetch').mockResolvedValue({
      ok: true,
      json: async () => ({ AvailabilityZoneID: 'use1-az2' }),
    } as Response);

    const { handler } = await import('./handler-direct');

    // When
    await handler();
    await handler();

    // Then
    expect(fetchSpy).toHaveBeenCalledTimes(1);
  });
});
