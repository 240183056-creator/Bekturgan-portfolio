# Print runs of Russian-language books

## Question

How did the number of copies printed per edition change between 1992 and 2012? Could a single yearly trend describe the fall?

## Data

I collected 10,002 catalog entries from LoveRead. One row describes a book edition. The 10 fields include its title, author, publisher, publication year, page count and print run. For the model, I kept 8,513 entries with the required fields in years with at least 25 complete editions. [LoveRead catalog](https://loveread.ec/) · [Catalog snapshot (CSV)](data/loveread_books_data.csv)

## Method

I checked the units before converting Russian text to numbers. A value such as `84×108/32` is a paper format and would give a false print run if I kept only the first number. I fitted one straight trend and a second model with book length, publisher and two yearly slopes. A log scale let me compare percentage changes across very different print runs.

## Main result

The median was 100,000 copies in both 1992 and 1993, 12,000 in 1997 and 6,000 in 2010. The second model fitted the catalog best with a change in 1997, estimating a 37.5% yearly decline before the change and 2.8% afterward. The catalog mainly covers popular fiction, so these figures describe its editions.

![Annual median print run in copies with the middle half of editions shaded](images/print_runs_by_year.png)

## What I learned

Checking units caught six entries where the print-run field contained something else. Plotting the first model’s errors by year showed me where a single slope missed the pattern.

[Open the analysis notebook](book_print_runs.ipynb) · [Portfolio](https://github.com/240183056-creator/data-science-portfolio)
