/**
 * First / Previous / Next / Last controls for the post list.
 *
 * Flow step 1 (synchronous variant): a click dispatches the plain action
 * `setPage(n)` directly. There is no thunk or fetch, so the flow continues from
 * step 4: the reducer stores the page and the selectors recompute, which
 * re-renders this component and the list (step 6).
 */
import { setPage } from "../actions/postActions";
import { useAppDispatch, useAppSelector } from "../hooks";
import { selectCurrentPage, selectTotalPages } from "../selectors/postSelectors";

function Pagination() {
  const currentPage = useAppSelector(selectCurrentPage);
  const totalPages = useAppSelector(selectTotalPages);
  const dispatch = useAppDispatch();

  // A single page needs no controls
  if (totalPages <= 1) return null;

  const isFirst = currentPage === 1;
  const isLast = currentPage === totalPages;

  // One button; disabled buttons don't dispatch
  const control = (label: string, ariaLabel: string, page: number, disabled: boolean) => (
    <li className={`page-item${disabled ? " disabled" : ""}`}>
      <button
        type="button"
        className="page-link"
        aria-label={ariaLabel}
        disabled={disabled}
        onClick={() => dispatch(setPage(page))}
      >
        {label}
      </button>
    </li>
  );

  return (
    <nav aria-label="Posts pagination" className="app-pagination mt-4">
      <ul className="pagination justify-content-center flex-wrap mb-0">
        {control("«", "First page", 1, isFirst)}
        {control("‹", "Previous page", currentPage - 1, isFirst)}
        <li className="page-item active" aria-current="page">
          <span className="page-link">
            Page {currentPage} of {totalPages}
          </span>
        </li>
        {control("›", "Next page", currentPage + 1, isLast)}
        {control("»", "Last page", totalPages, isLast)}
      </ul>
    </nav>
  );
}

export default Pagination;
