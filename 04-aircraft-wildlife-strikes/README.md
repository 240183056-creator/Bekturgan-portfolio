# Wildlife strikes and aircraft damage

Team project with Aziza Zhuman, developed during the Python for Data Analysis course.

## Question

Among reported wildlife strikes, how often was an aircraft damaged for each animal group? How well did the model’s estimates carry over to later reports?

## Data

The US Federal Aviation Administration (FAA) archive contains 174,104 reports from 1990 through September 2015. One row represents a reported strike, with 66 original fields. We used 10 fields covering year, month, species code and name, number of animals, flight phase, height, time of day, aircraft mass and the damage outcome. [FAA dataset on Kaggle](https://www.kaggle.com/datasets/faa/wildlife-strikes) · [Original data (zipped CSV)](data/database.zip)

## Method

We grouped species by their codes and checked the groups against the names in the reports. Logistic regression estimated the probability of damage while accounting for flight conditions, year and aircraft mass. For a separate check, we fitted the model using reports through 2013 and predicted damage in 24,124 later reports.

## Main result

Damage was recorded in 84.1% of reports involving the deer family, 40.4% for ducks, geese and swans, and 2.1% for perching birds. In the highest predicted-risk group in 2014–2015, the model estimated 24.6% damage and the records showed 24.4%. It tended to overestimate damage in the lower-risk groups.

![Percentage of reported strikes with aircraft damage for each animal group](images/damage_by_animal.png)

## What I learned

Reading the species names showed why the same broad code prefix could include both deer and cattle. Keeping a separate group for missing flight details let us retain incomplete reports in the analysis.

[Open the analysis notebook](wildlife_strikes.ipynb) · [Portfolio](https://github.com/240183056-creator/data-science-portfolio)
