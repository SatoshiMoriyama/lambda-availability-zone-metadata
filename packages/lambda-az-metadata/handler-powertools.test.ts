const mockGetMetadata = jest.fn();
jest.mock('@aws-lambda-powertools/commons/utils/metadata', () => ({
  getMetadata: mockGetMetadata,
}));

describe('handler-powertools', () => {
  beforeEach(() => {
    jest.resetModules();
    mockGetMetadata.mockReset();
  });

  test('should return azId from powertools metadata', async () => {
    // Given
    mockGetMetadata.mockResolvedValue({ AvailabilityZoneID: 'use1-az1' });
    const { handler } = await import('./handler-powertools');

    // When
    const result = await handler();

    // Then
    expect(result.statusCode).toBe(200);
    expect(JSON.parse(result.body)).toEqual({
      method: 'powertools',
      azId: 'use1-az1',
    });
  });

  test('should throw when AvailabilityZoneID is missing', async () => {
    // Given
    mockGetMetadata.mockResolvedValue({});
    const { handler } = await import('./handler-powertools');

    // When / Then
    await expect(handler()).rejects.toThrow(
      'AvailabilityZoneID not found in metadata response',
    );
  });

  test('should cache metadata across invocations', async () => {
    // Given
    mockGetMetadata.mockResolvedValue({ AvailabilityZoneID: 'use1-az2' });
    const { handler } = await import('./handler-powertools');

    // When
    await handler();
    await handler();

    // Then
    expect(mockGetMetadata).toHaveBeenCalledTimes(1);
  });
});
