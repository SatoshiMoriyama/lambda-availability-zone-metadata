"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handler = void 0;
const metadata_1 = require("@aws-lambda-powertools/commons/utils/metadata");
let cachedMetadata;
const handler = async () => {
    if (!cachedMetadata) {
        cachedMetadata = await (0, metadata_1.getMetadata)();
    }
    return {
        statusCode: 200,
        body: JSON.stringify({
            method: 'powertools',
            metadata: cachedMetadata,
        }),
    };
};
exports.handler = handler;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaGFuZGxlci1wb3dlcnRvb2xzLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiaGFuZGxlci1wb3dlcnRvb2xzLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7OztBQUFBLDRFQUE0RTtBQUU1RSxJQUFJLGNBQW1ELENBQUM7QUFFakQsTUFBTSxPQUFPLEdBQUcsS0FBSyxJQUFJLEVBQUU7SUFDaEMsSUFBSSxDQUFDLGNBQWMsRUFBRSxDQUFDO1FBQ3BCLGNBQWMsR0FBRyxNQUFNLElBQUEsc0JBQVcsR0FBRSxDQUFDO0lBQ3ZDLENBQUM7SUFFRCxPQUFPO1FBQ0wsVUFBVSxFQUFFLEdBQUc7UUFDZixJQUFJLEVBQUUsSUFBSSxDQUFDLFNBQVMsQ0FBQztZQUNuQixNQUFNLEVBQUUsWUFBWTtZQUNwQixRQUFRLEVBQUUsY0FBYztTQUN6QixDQUFDO0tBQ0gsQ0FBQztBQUNKLENBQUMsQ0FBQztBQVpXLFFBQUEsT0FBTyxXQVlsQiIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IGdldE1ldGFkYXRhIH0gZnJvbSAnQGF3cy1sYW1iZGEtcG93ZXJ0b29scy9jb21tb25zL3V0aWxzL21ldGFkYXRhJztcblxubGV0IGNhY2hlZE1ldGFkYXRhOiBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB8IHVuZGVmaW5lZDtcblxuZXhwb3J0IGNvbnN0IGhhbmRsZXIgPSBhc3luYyAoKSA9PiB7XG4gIGlmICghY2FjaGVkTWV0YWRhdGEpIHtcbiAgICBjYWNoZWRNZXRhZGF0YSA9IGF3YWl0IGdldE1ldGFkYXRhKCk7XG4gIH1cblxuICByZXR1cm4ge1xuICAgIHN0YXR1c0NvZGU6IDIwMCxcbiAgICBib2R5OiBKU09OLnN0cmluZ2lmeSh7XG4gICAgICBtZXRob2Q6ICdwb3dlcnRvb2xzJyxcbiAgICAgIG1ldGFkYXRhOiBjYWNoZWRNZXRhZGF0YSxcbiAgICB9KSxcbiAgfTtcbn07XG4iXX0=