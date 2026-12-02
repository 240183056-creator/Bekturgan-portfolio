# Bekturgan Dyussembaiuly

<!-- Live website: add your Vercel link here, e.g. **Website:** https://your-name.vercel.app -->

I’m a third-year Data Science and Statistics student at SDU University in Kazakhstan. I like working with data that starts out messy, especially online listings and catalogs, and using it to answer practical questions. I’m looking for an entry-level role in data analysis or data science.

## Projects

| Project | One finding | Own repository |
|---|---|---|
| [Print runs of Russian-language books](01-book-print-runs/README.md) | In one online catalog, the median print run fell from 100,000 copies in 1992 to 12,000 in 1997. | [Print-runs-of-Russian-language-books](https://github.com/240183056-creator/Print-runs-of-Russian-language-books) |
| [Late deliveries and low customer ratings](02-late-deliveries-sql/README.md) | Low ratings appeared on 12.4% of orders delivered on the promised day and 67.7% of orders delivered 4–7 days late. | [late-deliveries-sql](https://github.com/240183056-creator/late-deliveries-sql) |
| [Apartment asking prices in Kazakhstan](03-kazakhstan-apartment-prices/README.md) | For listings with similar recorded features, the model estimated 31.2% higher asking prices in Almaty than in Astana. | [kazakhstan-apartment-prices](https://github.com/240183056-creator/kazakhstan-apartment-prices) |
| [Wildlife strikes and aircraft damage](04-aircraft-wildlife-strikes/README.md) | Damage appeared in 40.4% of reports involving ducks, geese or swans and 2.1% of those involving perching birds. | [aircraft-wildlife-strikes](https://github.com/240183056-creator/aircraft-wildlife-strikes) |

## Skills

- Python, SQL and SQLite for collecting, joining and cleaning data.
- pandas, NumPy, SciPy and scikit-learn for statistics, regression and model evaluation.
- Matplotlib for charts. Jupyter, Google Colab, Excel, Git and GitHub for analysis and collaboration.

## Experience and education

- Data Analyst Intern, Tengizchevroil (TCO).
- Data Analyst Intern, Kerneu Group.
- B.Sc. in Data Science and Statistics, SDU University, 2024–present. GPA 3.71/4.00.

## Certificates

- Coursera — Python for Data Science, SQL for Data Science, and Data Science and Data Analytics Fundamentals.
- Stepik — Python Programming and Data Analysis.

**Languages** — Kazakh (native), Russian (fluent) and English (B1).

## Run the notebooks

Each project page links to the notebook, its input data and one key chart. To reproduce the results, extract the full portfolio, open a terminal in the directory containing `requirements.txt` and run these commands with Python 3.12.

```bash
python -m pip install -r requirements.txt
python -m jupyterlab
```

Open a project notebook in JupyterLab and select **Kernel → Restart Kernel and Run All Cells**. Each notebook reads its own `data` folder. The saved snapshots are sufficient for every analysis.

## Website

The portfolio site (`src/`, `index.html`) is written in **TypeScript** with **React**, **Tailwind CSS** and **Vite**. Each project page shows the README summary and the full notebook (code, outputs and charts) generated from the `.ipynb` file.

```bash
npm install
npm run dev        # local site at http://localhost:5173
npm run build      # production build in dist/
npm run content    # regenerate src/content/*.json after changing a notebook or README
```

Deploying to Vercel is described in [DEPLOY.md](DEPLOY.md).
