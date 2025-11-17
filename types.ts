
export interface Route {
  method: string;
  duration: string;
  cost: string;
  details: string;
}

export interface TripPlan {
  fastestRoute: Route;
  cheapestRoute: Route;
  packingList: string[];
}

export interface TripResult {
  tripPlan: TripPlan;
  architecturePlan: string;
  destinationImage: string;
}
