import { useState, useEffect, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import ProductCard from "@/components/product-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Search, Filter, X } from "lucide-react";
import { Product } from "@/shared/schema";
import type { FilterState } from "@/lib/types";
import { ProductList } from "@/data/Productlist";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

const PAGE_SIZE = 30;

export default function Products() {
  const [location, setLocation] = useLocation();
  const [filters, setFilters] = useState<FilterState>({});
  const [showFilters, setShowFilters] = useState(false);
  const [page, setPage] = useState(1);

  const pd: Product[] = (ProductList ?? []);

  // Fixed category list
const categories = [
  "New Arrivals",
  "Suits",
  "Shirts",
  "Jackets",
  "Trousers",
  "Accessories",
  "Footwear",
  "Casual Wear",
  "Formal Wear"
];

  

  useEffect(() => {
    const params = new URLSearchParams(location.split("?")[1] || "");
    const newFilters: FilterState = {};
    if (params.get("category")) newFilters.category = params.get("category")!;
    if (params.get("search")) newFilters.search = params.get("search")!;
    setFilters(newFilters);
    setPage(1);
  }, [location]);

  const { data: products = [], isLoading } = useQuery<Product[]>({
    queryKey: ["/api/products", filters],
    initialData: pd,
  });

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      let match = true;
      if (filters.category) match = match && p.terms === filters.category;
      if (filters.search) {
        match =
          match &&
          p.name.toLowerCase().includes(filters.search.toLowerCase());
      }
      return match;
    });
  }, [products, filters]);

  const paginatedProducts = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filteredProducts.slice(start, start + PAGE_SIZE);
  }, [filteredProducts, page]);

  const totalPages = Math.ceil(filteredProducts.length / PAGE_SIZE);

  const updateFilters = (newFilters: Partial<FilterState>) => {
    const updatedFilters = { ...filters, ...newFilters };
    setFilters(updatedFilters);
    const params = new URLSearchParams();
    Object.entries(updatedFilters).forEach(([key, value]) => {
      if (value) params.set(key, value.toString());
    });
    setLocation(`/products${params.toString() ? `?${params.toString()}` : ""}`);
  };

  const clearFilter = (filterKey: keyof FilterState) => {
    const newFilters = { ...filters };
    delete newFilters[filterKey];
    setFilters(newFilters);
    const params = new URLSearchParams();
    Object.entries(newFilters).forEach(([key, value]) => {
      if (value) params.set(key, value.toString());
    });
    setLocation(`/products${params.toString() ? `?${params.toString()}` : ""}`);
  };

  const clearAllFilters = () => {
    setFilters({});
    setLocation("/products");
  };

  const activeFiltersCount = Object.keys(filters).length;

  const getPageNumbers = () => {
    const delta = 2; // number of pages to show around current
    const range: number[] = [];
    for (
      let i = Math.max(1, page - delta);
      i <= Math.min(totalPages, page + delta);
      i++
    ) {
      range.push(i);
    }
    return range;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-serif font-bold text-charcoal mb-4">
            Our Products
          </h1>
          <p className="text-warm-gray">
            Premium menswear collection for every occasion
          </p>
        </div>

        {/* Search & Category */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search for shirts, jackets, suits..."
                value={filters.search || ""}
                onChange={(e) => updateFilters({ search: e.target.value })}
                className="pl-10"
              />
            </div>

            <Select
              value={filters.category || "all"}
              onValueChange={(value) =>
                updateFilters({ category: value === "all" ? undefined : value })
              }
            >
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
            >
              <Filter className="h-4 w-4 mr-2" />
              Filters {activeFiltersCount > 0 && `(${activeFiltersCount})`}
            </Button>
          </div>

          {activeFiltersCount > 0 && (
            <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t">
              {Object.entries(filters).map(
                ([key, value]) =>
                  value && (
                    <Badge
                      key={key}
                      variant="secondary"
                      className="flex items-center gap-1"
                    >
                      {key}: {value}
                      <button
                        onClick={() => clearFilter(key as keyof FilterState)}
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  )
              )}
              <Button variant="ghost" size="sm" onClick={clearAllFilters}>
                Clear All
              </Button>
            </div>
          )}
        </div>

        {isLoading ? (
          <p>Loading...</p>
        ) : paginatedProducts.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {paginatedProducts.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-center items-center mt-8">
              <Pagination>
                <PaginationContent>
                  <PaginationItem>
                    <PaginationPrevious
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        if (page > 1) setPage((p) => p - 1);
                      }}
                    />
                  </PaginationItem>

                  {getPageNumbers().map((num) => (
                    <PaginationItem key={num}>
                      <PaginationLink
                        href="#"
                        isActive={page === num}
                        onClick={(e) => {
                          e.preventDefault();
                          setPage(num);
                        }}
                      >
                        {num}
                      </PaginationLink>
                    </PaginationItem>
                  ))}

                  {page + 2 < totalPages && (
                    <>
                      <PaginationItem>
                        <PaginationEllipsis />
                      </PaginationItem>
                      <PaginationItem>
                        <PaginationLink
                          href="#"
                          onClick={(e) => {
                            e.preventDefault();
                            setPage(totalPages);
                          }}
                        >
                          {totalPages}
                        </PaginationLink>
                      </PaginationItem>
                    </>
                  )}

                  <PaginationItem>
                    <PaginationNext
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        if (page < totalPages) setPage((p) => p + 1);
                      }}
                    />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            </div>
          </>
        ) : (
          <div className="text-center py-16">
            <h3 className="text-xl font-medium text-charcoal mb-2">
              No products found
            </h3>
            <p className="text-warm-gray mb-4">
              Try adjusting your filters or search terms
            </p>
            <Button onClick={clearAllFilters}>Clear All Filters</Button>
          </div>
        )}
      </div>
    </div>
  );
}
