import React from "react";
import '@testing-library/jest-dom';
import { render, screen } from "@testing-library/react";
import App from "./App";

describe("App component smoke tests", () => {
  it("renders Filters, Sort, and ProductList container", () => {
    render(<App />);
    expect(screen.getByText(/Filters/i)).toBeInTheDocument();
    expect(screen.getByText(/Sort/i)).toBeInTheDocument();
    expect(screen.getByRole("main")).toBeInTheDocument();
  });

  it('shows "No products found" message when product list is empty', async () => {
    render(<App initialProducts={[]} />);

    expect(await screen.findByText(/No products found/i)).toBeInTheDocument();
  });
});
