function unwrapInnerData(value) {
  if (!value) return value;

  if (typeof value !== 'object') {
    return value;
  }

  if ('success' in value && 'data' in value) {
    return unwrapInnerData(value.data);
  }

  if ('content' in value && Array.isArray(value.content)) {
    return value;
  }

  if ('data' in value && value.data !== value) {
    return unwrapInnerData(value.data);
  }

  return value;
}

export function unwrapResponse(payload) {
  if (!payload) return null;

  if (typeof payload === 'object' && 'data' in payload) {
    return unwrapInnerData(payload.data);
  }

  return unwrapInnerData(payload);
}

export function unwrapPageResponse(payload) {
  const data = unwrapResponse(payload);

  if (Array.isArray(data)) {
    return {
      content: data,
      totalElements: data.length,
      totalPages: 1,
      number: 0,
      size: data.length,
    };
  }

  if (!data || typeof data !== 'object') {
    return {
      content: [],
      totalElements: 0,
      totalPages: 0,
      number: 0,
      size: 0,
    };
  }

  if (Array.isArray(data.content)) {
    return {
      content: data.content,
      totalElements: data.totalElements ?? data.content.length,
      totalPages: data.totalPages ?? 1,
      number: data.number ?? 0,
      size: data.size ?? data.content.length,
      numberOfElements: data.numberOfElements ?? data.content.length,
      first: data.first,
      last: data.last,
    };
  }

  return {
    content: [],
    totalElements: 0,
    totalPages: 0,
    number: 0,
    size: 0,
  };
}

export function unwrapErrorMessage(error, fallback = 'Something went wrong') {
  const message = error?.response?.data?.message || error?.response?.data?.error || error?.message;
  return message || fallback;
}
