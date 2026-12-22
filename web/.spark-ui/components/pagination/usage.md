# Pagination usage

Set count to the total record count. Read page from parts.root.onPageChange and use pageSize to request the next slice. Reset the page when filtering changes the result set.

Check `PaginationProps` in your installed `$lib/components/ui/pagination` entry (index.ts) for the complete local API.

For the interaction pattern, responsibilities and verification, see `guide pattern-pagination`.
