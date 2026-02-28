const API_BASE_URL = "https://briefing-api-365936249363.me-central1.run.app";

export interface CreateBriefingPayload {
  conference_name: string;
  dates: string;
  city: string;
  country: string;
  conference_url: string;
  agenda_speakers_url?: string;
  speakers_url?: string;
  delegate_name?: string;
  delegate_role?: string;
  special_focus?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

export const createBriefing = async (
  payload: CreateBriefingPayload
): Promise<ApiResponse<any>> => {
  try {
    const response = await fetch(`${API_BASE_URL}/briefing`, {
      method: "POST",
      headers: {
        "accept": "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      return {
        success: false,
        error: errorData.message || `Error: ${response.statusText}`,
      };
    }

    const data = await response.json();
    return {
      success: true,
      data,
    };
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "An unknown error occurred";
    return {
      success: false,
      error: errorMessage,
    };
  }
};
