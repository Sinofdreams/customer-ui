export type CustomerGet = {
  Search?: string;
  CountryCode?: string;
  Active?: boolean;
  StartDate?: string;
  EndDate?: string;
  SortBy?: string;
  IsDescending?: boolean;
  PageNumber?: number;
  PageSize?: number;
};
