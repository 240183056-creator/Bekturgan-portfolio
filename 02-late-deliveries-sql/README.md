# Late deliveries and low customer ratings

## Question

How often did customers give an order one or two stars when it arrived late? Did the timing still matter after accounting for the size and value of the order?

## Data

Olist released anonymized orders from Brazilian marketplaces covering 2016–2018. I joined seven tables, including 99,441 orders, 112,650 items and 99,224 reviews. The resulting table has 95,824 rows and 11 columns, including the order ID. Each row is one delivered order with a review, its delivery dates or timing, order characteristics and customer rating. [Olist dataset](https://www.kaggle.com/datasets/olistbr/brazilian-ecommerce)

The included ZIP preserves every row of the seven input tables and contains the columns used in this analysis. The notebook reads it directly. The selected data are shared under Olist’s original license. [Input tables (ZIP)](data/olist_tables.zip) · [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)

## Method

I used SQL to keep the latest review and group the items before joining them to each order. I compared the low-rating share across delivery times, then fitted logistic regression because the outcome has two possibilities, a low rating or a rating of three stars or higher. I checked its predictions on a held-out fifth of the orders.

## Main result

Among orders delivered on the promised date, 12.4% received one or two stars. The share was 32.1% for orders 1–3 days late and 67.7% for orders 4–7 days late. The association remained after accounting for total delivery time, order value and whether there were several items or sellers.

![Percentage of reviewed orders rated one or two stars in each delivery group](images/bad_reviews_by_delivery.png)

## What I learned

Joining all items and reviews at once can count an order more than once. Building one row per order first gave each customer rating the same weight in the comparison.

[Open the analysis notebook](late_deliveries_sql.ipynb) · [Portfolio](https://github.com/240183056-creator/data-science-portfolio)
