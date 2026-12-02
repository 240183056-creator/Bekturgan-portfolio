# Apartment asking prices in Kazakhstan

Team project with Dastan, Arman and Nursultan.

## Question

How do asking prices compare between Almaty and Astana for apartments with similar features? How close can a model get to the listed price?

## Data

We collected 15,000 listings from Krisha.kz. Each row is one apartment advertised for sale. The 10 original fields cover the listing ID and title, price, address, city, rooms, area, floor, building height and construction year. We excluded 1,202 listings with a “from” price and 87 more with missing or out-of-range values, leaving 13,711 listings. [Krisha.kz listings](https://krisha.kz/prodazha/kvartiry/) · [Listing snapshot (CSV)](data/krisha_raw_data.csv)

## Method

We compared cities with a regression that accounts for area, rooms, building period, floor position and building height. Modeling price and area on a log scale let us express differences as percentages. To test prediction, we trained the regression and a random forest on the same 80% of listings and compared them on the remaining 20%.

## Main result

For apartments with similar recorded features, the model estimated 31.2% higher asking prices in Almaty than in Astana, with a 95% confidence interval from 29.5% to 32.9%. On 2,743 held-out listings, the median absolute error as a percentage of the asking price was 17.8% for linear regression and 16.4% for the random forest. These figures describe sellers’ asking prices in the sample.

![Adjusted percentage differences in city asking prices relative to Astana with 95% confidence intervals](images/price_effects.png)

## What I learned

A “from” price can look like an exact price as soon as the text is converted to a number. Checking the original label first made the comparison more meaningful.

[Open the analysis notebook](apartment_prices.ipynb) · [Portfolio](https://github.com/240183056-creator/data-science-portfolio)
