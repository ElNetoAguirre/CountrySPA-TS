import { Component, inject, linkedSignal } from "@angular/core";
import { rxResource } from "@angular/core/rxjs-interop";
import { ActivatedRoute, Router } from "@angular/router";
import { of } from "rxjs";
import { SearchInput } from "../../components/search-input/search-input";
import { CountryList } from "../../components/country-list/country-list";
import { CountryService } from "../../services/country";

@Component({
  selector: "by-country-page",
  imports: [SearchInput, CountryList],
  templateUrl: "./by-country-page.html",
})

export class ByCountryPage {
  countryService = inject(CountryService);

  activatedRoute = inject(ActivatedRoute);
  router = inject(Router)
  queryParam = this.activatedRoute.snapshot.queryParamMap.get("query") ?? "";

  query = linkedSignal(() => this.queryParam ?? "");

  countryResource = rxResource({
    params: () => ({query: this.query()}),
    stream: ({params}) => {
      if(!params.query) return of([]);
      this.router.navigate(["country/by-country"], {
        queryParams: {
          query: params.query,
        }
      });
      return this.countryService.searchByCountry(params.query);
    },
  });



  // countryResource = resource({
  //   params: () => ({query: this.query()}),
  //   loader: async ({params}) => {
  //     if(!params.query) return [];

  //     return await firstValueFrom(
  //       this.countryService.searchByCountry(params.query)
  //     );
  //   },
  // });
}
