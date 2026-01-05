import type { IStation } from "../types";

const API_URL =
  "https://gist.githubusercontent.com/neysidev/bbd40032f0f4e167a1e6a8b3e99a490c/raw";

export const fetchStations = async (): Promise<IStation[]> => {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`Failed to fetch stations: ${response.statusText}`);
    }

    const data: IStation[] = await response.json();
    return data;
  } catch (error) {
    throw new Error(
      error instanceof Error
        ? `Error fetching stations: ${error.message}`
        : "Unknown error occurred while fetching stations"
    );
  }
};
