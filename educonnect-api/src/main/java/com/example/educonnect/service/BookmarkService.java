package com.example.educonnect.service;

import com.example.educonnect.dto.response.OpportunityResponse;
import java.util.List;

public interface BookmarkService {
    void bookmark(Long opportunityId);
    void unbookmark(Long opportunityId);
    List<OpportunityResponse> getMyBookmarks();
}
