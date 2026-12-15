import type { Project } from './types';

const GH = 'https://github.com/mohammedben10';

export const projects: Project[] = [
  // ────────────────────────────────────────────────────────────── PERSONAL
  {
    slug: 'ecommerce-elt-airflow-dbt',
    category: 'personal',
    order: 1,
    title: 'E-Commerce ELT Platform',
    cardTitle: 'E-Commerce ELT Platform',
    tagline:
      'Airflow-orchestrated ELT: FakeStore API → PostgreSQL raw layer → dbt staging & marts → FastAPI analytics explorer.',
    summary:
      'A containerised ELT pipeline with idempotent ingestion, tested dbt models, a quality gate and a browser analytics explorer served straight from the warehouse.',
    status: 'Verified locally · 2026-12-15',
    statusTone: 'success',
    period: '2025',
    context: 'Personal project',
    role: 'Data engineering — pipeline, transformation, serving layer',
    repo: `${GH}/ecommerce-elt-airflow-dbt`,
    demoNote:
      'Not publicly hosted. The full stack (Airflow, warehouse, API) runs locally with one docker compose up; screenshots and figures on this page come from that verified run.',
    stack: ['Apache Airflow 3.3', 'dbt 1.9', 'PostgreSQL 16', 'FastAPI', 'Pydantic v2', 'Docker Compose', 'pytest'],
    metrics: [
      { value: '6/6', label: 'pytest checks passing' },
      { value: '4 → 20', label: 'categories → products served' },
      { value: '3 tasks', label: 'extract → dbt → quality gate' },
      { value: '1 command', label: 'docker compose up' },
    ],
    cover: '/projects/ecommerce-elt-airflow-dbt/elt-explorer.png',
    coverAlt: 'E-Commerce ELT Analytics explorer showing KPIs, category summary and product catalog',
    problem:
      'Product data sits behind a third-party REST API that changes without notice. Answering simple questions — which category is largest, what does the catalogue cost on average — meant manual exports, with no repeatable definition of the truth and no automated check that the data is still valid.',
    solution:
      'A single docker compose up brings up a dedicated analytics warehouse, an Airflow 3.3 Celery cluster and a FastAPI service. A daily DAG extracts products from the FakeStore API, upserts them idempotently into raw_products, runs dbt to build a typed staging view and a category_summary mart, executes dbt tests plus a data-quality gate, and the API serves the marts alongside a dependency-free Analytics Explorer rendered at /.',
    architecture: {
      caption: 'One DAG orchestrates extraction, transformation, testing and quality gating; the API serves only tested marts.',
      nodes: [
        'FakeStore REST API',
        'extract.py · idempotent UPSERT',
        'PostgreSQL 16 · raw_products',
        'dbt staging → category_summary',
        'dbt test + quality gate',
        'FastAPI · /products /category-summary',
        'Analytics Explorer (/)',
      ],
    },
    dataFlow: [
      {
        title: 'Extract & load',
        body: 'The extract_and_load task calls extract.py, pages through the FakeStore API and performs an idempotent UPSERT into raw_products, so re-running a day never duplicates rows.',
      },
      {
        title: 'Transform with dbt',
        body: 'run_dbt builds staging_products (typing, filtering, deduplication) and the category_summary mart from the raw layer using an env-var driven profile.',
      },
      {
        title: 'Test & gate',
        body: 'dbt test checks uniqueness and null-safety on the staging model, then validate_data_quality confirms the warehouse is populated before the run is allowed to succeed.',
      },
      {
        title: 'Serve',
        body: 'FastAPI exposes /products (filter + pagination), /products/{id}, /category-summary and /health. Endpoints return 503 when the warehouse has not been populated yet instead of empty 200s.',
      },
      {
        title: 'Explore',
        body: 'The root / route serves a static Analytics Explorer that calls those endpoints: KPI cards, category summary bars, and a searchable, filterable product catalog.',
      },
    ],
    implementation: [
      {
        title: 'Orchestration',
        points: [
          'Airflow 3.3 with CeleryExecutor: dedicated metadata Postgres, Redis broker and separate API server, scheduler, worker, triggerer and dag-processor containers.',
          'DAG ecommerce_elt_pipeline with three chained tasks: extract_and_load (PythonOperator) → run_dbt (BashOperator) → validate_data_quality (PythonOperator), one retry each, daily schedule.',
          'scripts/init_env.py generates .env and a Fernet key so the stack starts without hand-edited secrets.',
        ],
      },
      {
        title: 'Warehouse & transformation',
        points: [
          'A warehouse service kept separate from Airflow metadata so analytics workloads never touch orchestration state.',
          'dbt models under dbt/models/staging and dbt/models/marts, with schema tests and profiles driven entirely by environment variables.',
          'Safe PostgreSQL DSN construction (sslmode-aware) so the same code works with local containers and managed credentials.',
        ],
      },
      {
        title: 'Serving layer',
        points: [
          'Typed Pydantic v2 response schemas and clean 503 handling when marts are empty.',
          'Zero-build static explorer (static/index.html) bundled into the API image and mounted at /static.',
          'render.yaml blueprint kept for an API-only deployment target.',
        ],
      },
    ],
    challenges: [
      {
        title: 'Credentials that work everywhere',
        body: 'Hard-coded DSN strings broke as soon as credentials or SSL requirements changed. I replaced them with an env-driven DSN builder supporting sslmode, which is what managed Postgres providers expect.',
      },
      {
        title: 'Silent empty states',
        body: 'Querying a fresh warehouse returned empty lists with HTTP 200, which hides pipeline failures. Endpoints now answer 503 until the marts contain data.',
      },
      {
        title: 'Shipping the explorer inside the image',
        body: 'The static UI worked locally but the container kept returning the JSON root: the Dockerfile did not copy static/. Adding the COPY step and rebuilding fixed it — the live screenshot on this page is the proof.',
      },
    ],
    results: {
      intro:
        'Verified on 2026-12-15 with the full Docker stack running locally: Airflow 3.3, the analytics warehouse, and the API rebuilt from the committed Dockerfile.',
      bullets: [
        '6/6 pytest checks pass.',
        'DAG ecommerce_elt_pipeline completed its scheduled run for 2026-12-15 with all tasks green; the runs page shows the full history.',
        'The explorer reports 4 categories and 20 staged products, an average price of $162.05, with Electronics as the largest category (6 products, avg $332.50).',
        'Docker rebuild served the explorer at http://127.0.0.1:8000/ with no browser console errors (Playwright check).',
      ],
    },
    limitations: [
      'The full stack is not publicly hosted: Airflow, PostgreSQL, Redis and the FastAPI service require Docker and local compute.',
      'The public REST source is FakeStoreAPI, so the demo catalogue is synthetic public demo data rather than live commercial transactions.',
      'The metrics and screenshots represent the 2026-12-15 local run; warehouse state can change if the pipeline is re-run with different source data.',
    ],
    screenshots: [
      {
        src: '/projects/ecommerce-elt-airflow-dbt/elt-explorer.png',
        alt: 'Analytics explorer with KPI cards, category bars and product table',
        caption: 'Analytics Explorer at / — live data from the dbt-built marts through FastAPI.',
      },
      {
        src: '/projects/ecommerce-elt-airflow-dbt/airflow-dag.png',
        alt: 'Airflow DAG overview for ecommerce_elt_pipeline',
        caption: 'Airflow 3.3 DAG overview — latest run 2026-12-15 succeeded, 0 failed tasks in the last 24 hours.',
      },
      {
        src: '/projects/ecommerce-elt-airflow-dbt/airflow-grid.png',
        alt: 'Airflow Tasks tab listing the three DAG tasks',
        caption: 'DAG tasks and trigger rules: extract_and_load → run_dbt → validate_data_quality.',
      },
      {
        src: '/projects/ecommerce-elt-airflow-dbt/airflow-runs.png',
        alt: 'Airflow runs history page',
        caption: 'Run history in Airflow — earlier failures and the latest green runs side by side.',
      },
      {
        src: '/projects/ecommerce-elt-airflow-dbt/airflow-home.png',
        alt: 'Airflow home page listing the ecommerce_elt_pipeline DAG',
        caption: 'Airflow home listing the pipeline DAG.',
      },
    ],
    run: [
      { label: 'Configure environment', command: 'cp .env.example .env && python scripts/init_env.py' },
      { label: 'Start the stack', command: 'docker compose up -d --build' },
      { label: 'Analytics explorer', command: 'open http://localhost:8000/' },
      { label: 'Trigger the DAG', command: 'docker compose exec airflow-scheduler airflow dags trigger ecommerce_elt_pipeline' },
      { label: 'Run tests', command: 'pytest -v' },
    ],
    keywords: ['Airflow', 'dbt', 'PostgreSQL', 'FastAPI', 'Docker', 'ELT', 'Data quality'],
  },

  {
    slug: 'enterprise-rag-assistant',
    category: 'personal',
    order: 2,
    title: 'Enterprise RAG Assistant',
    cardTitle: 'Enterprise RAG Assistant',
    tagline:
      'Grounded question answering over six corporate policy documents with Gemini, ChromaDB and source citations.',
    summary:
      'A retrieval-augmented FastAPI service and chat interface that answers policy questions strictly from indexed company documents and shows the sources it consulted.',
    status: 'Verified locally · 2026-12-15',
    statusTone: 'success',
    period: '2025',
    context: 'Personal project',
    role: 'AI engineering — ingestion, retrieval, generation, API and UI',
    repo: `${GH}/enterprise-rag-assistant`,
    demoNote:
      'Not publicly hosted: the demo needs a Gemini API key. The app runs locally with Docker or uvicorn; the chat screenshot and quoted answer come from the verified local run.',
    stack: ['FastAPI', 'LangChain', 'Google Gemini', 'gemini-embedding-001', 'ChromaDB', 'Docker', 'Vanilla JS UI'],
    metrics: [
      { value: '6 docs', label: 'policy corpus indexed' },
      { value: 'Top-k + citations', label: 'every answer cites sources' },
      { value: '~9 s', label: 'grounded answer latency, local run' },
      { value: '3 endpoints', label: '/health · /documents · /ask' },
    ],
    cover: '/projects/enterprise-rag-assistant/rag-chat.png',
    coverAlt: 'Enterprise RAG chat showing a question and a grounded answer citing two policy documents',
    problem:
      'Answers to everyday company questions live across six long documents — HR benefits, finance and travel, IT security, customer SLAs, the sales playbook and the company directory. A general-purpose chatbot answers from memory: it cannot show where an answer comes from and can confidently invent policy details such as a service-credit percentage.',
    solution:
      'A retrieval-augmented generation service indexes the six policy documents into a persistent ChromaDB collection using Gemini embeddings. For each question it retrieves the most relevant chunks, builds a context-bound prompt, calls Gemini for generation and returns the answer together with the deduplicated source documents. The browser UI renders the answer as formatted text with source chips, and the service refuses to answer when the retrieved context does not support it.',
    architecture: {
      caption: 'Ingestion happens once on first boot; every /ask request runs retrieval → grounded generation → citations.',
      nodes: [
        'docs/ · 6 policy documents',
        'load_docs.py · chunk + embed',
        'ChromaDB · persistent vector store',
        'rag_engine.py · retriever + grounded prompt',
        'Gemini 3.5 Flash',
        'FastAPI · POST /ask',
        'Chat UI with source citations',
      ],
    },
    dataFlow: [
      {
        title: 'Index documents',
        body: 'On startup load_docs.py reads the Markdown policies under docs/, splits them into overlapping chunks, embeds each chunk with gemini-embedding-001 and persists them in the local ChromaDB collection (skipped when the collection already exists).',
      },
      {
        title: 'Retrieve context',
        body: 'POST /ask embeds the incoming question, queries ChromaDB for the closest chunks and keeps the top-k passages plus their document metadata.',
      },
      {
        title: 'Generate a grounded answer',
        body: 'rag_engine.py builds a system prompt that restricts the model to the retrieved context, includes the conversation history for follow-ups, and calls gemini-3.5-flash.',
      },
      {
        title: 'Return answer + sources',
        body: 'The response carries the answer and the source files actually used. The UI renders Markdown and a "Sources consulted" row of chips; /documents lists the active corpus and /health reports engine state.',
      },
    ],
    implementation: [
      {
        title: 'Retrieval & generation',
        points: [
          'LangChain document loaders and text splitters feed a Chroma vector store backed by Gemini embeddings.',
          'The RAG engine keeps a lazily-initialised singleton so the vector store is loaded once per process.',
          '/ask accepts an optional chat_history to support follow-up questions without losing grounding.',
        ],
      },
      {
        title: 'Interface',
        points: [
          'Single-page chat UI served by FastAPI at /, with a live engine badge, the active policy list, suggested queries, loading state and Markdown rendering.',
          'Source document chips under each answer expose the exact policy files that were consulted.',
        ],
      },
      {
        title: 'Packaging',
        points: [
          'Dockerfile with a start.sh entrypoint honouring $PORT, a render.yaml blueprint, and .env.example documenting GOOGLE_API_KEY.',
          'API key and vector store stay out of version control; the repository ships zero secrets.',
        ],
      },
    ],
    challenges: [
      {
        title: 'Making citations impossible to fake',
        body: 'The model never invents source names: sources are collected from the metadata of the chunks that were actually retrieved and passed to the prompt, so the chips under an answer always correspond to real retrieved files.',
      },
      {
        title: 'Faithfulness over fluency',
        body: 'A strict system prompt forces the assistant to answer only from the retrieved policy text, quote concrete numbers, and say when the context is insufficient instead of guessing.',
      },
      {
        title: 'First-boot indexing versus fast restarts',
        body: 'Embedding the corpus on every boot is slow and wastes API quota. The loader detects an existing Chroma collection and skips re-indexing, while an explicit reload path rebuilds it when documents change.',
      },
      {
        title: 'Deployability without host assumptions',
        body: 'The start script binds to the platform-provided $PORT and initialises the store on first request, so the same image runs locally and on any container host.',
      },
    ],
    results: {
      intro:
        'Verified end-to-end on 2026-12-15 against the live Gemini API with the app running at 127.0.0.1:8020.',
      bullets: [
        'Retrieval and generation verified via test_search.py and a full browser session with no console errors.',
        'Live question: "What service credit does an Enterprise customer receive if monthly uptime drops to 97%?" — the assistant answered 25% of the monthly fee (95.0%–98.99% bracket) and the 30-day claim process through the customer success manager.',
        'The answer cited 5_customer_success_and_service_level_agreements.md and 6_sales_playbook_and_commercial_pricing.md — both retrieved from the index, not hard-coded.',
        'Answer latency was about 9 seconds on the local machine including embedding, retrieval and Gemini generation.',
      ],
    },
    screenshots: [
      {
        src: '/projects/enterprise-rag-assistant/rag-chat.png',
        alt: 'RAG assistant answering a question about SLA service credits with sources listed',
        caption: 'A real grounded answer: 25% service credit for 97% uptime, citing the SLA policy document.',
      },
      {
        src: '/projects/enterprise-rag-assistant/rag-home.png',
        alt: 'RAG assistant welcome screen with active policies and suggested queries',
        caption: 'Welcome state — live engine badge, the six indexed policies and suggested queries.',
      },
    ],
    run: [
      { label: 'Create environment file', command: 'cp .env.example .env  # add GOOGLE_API_KEY' },
      { label: 'Install dependencies', command: 'pip install -r requirements.txt' },
      { label: 'Run locally', command: 'uvicorn api:app --host 127.0.0.1 --port 8020' },
      { label: 'Or with Docker', command: 'docker build -t rag-assistant . && docker run -p 8020:8020 --env-file .env rag-assistant' },
    ],
    keywords: ['RAG', 'LangChain', 'Gemini', 'ChromaDB', 'FastAPI', 'Embeddings', 'Citations'],
  },

  {
    slug: 'smartstock',
    category: 'personal',
    order: 3,
    title: 'SmartStock — Inventory & Order API',
    cardTitle: 'SmartStock',
    tagline:
      'FastAPI + PostgreSQL inventory backend with row-locked stock deduction, sales analytics and a dark operations console.',
    summary:
      'A transaction-safe inventory and order management API that prevents overselling with SELECT … FOR UPDATE row locks, plus a browser console for warehouse operators.',
    status: 'Verified locally · 2026-12-15',
    statusTone: 'success',
    period: '2025',
    context: 'Personal project',
    role: 'Backend & data — schema, API, transactions, console, tests',
    repo: `${GH}/SmartStock`,
    demoNote:
      'Not publicly hosted: the API needs a PostgreSQL instance. It runs locally with uvicorn; the console screenshot comes from the verified local run after a clean schema reset and seed.',
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'psycopg 3', 'Pydantic v2', 'pytest', 'Vanilla JS'],
    metrics: [
      { value: '10/10', label: 'pytest tests passing' },
      { value: '4 tables', label: 'customers · products · orders · order_items' },
      { value: '11', label: 'REST endpoints + console' },
      { value: '0', label: 'oversells — row-level locks' },
    ],
    cover: '/projects/smartstock/smartstock-console.png',
    coverAlt: 'SmartStock operations console showing KPI cards, inventory table, new order form, top selling products and low stock alerts',
    problem:
      'Small warehouses oversell when stock checks and stock deductions happen as separate steps: two orders for the last unit both read "1 in stock" and both succeed. Teams also lack a quick view of what is running low and what actually sells.',
    solution:
      'Orders are created inside a single transaction that locks the requested product rows with SELECT … FOR UPDATE, validates availability, then inserts the order and its line items while deducting stock atomically. Any shortage rolls the whole order back with a precise error message. Analytics endpoints aggregate top sellers and KPIs, and the API now ships with a dark operations console at / for day-to-day use.',
    architecture: {
      caption: 'A thin, typed FastAPI layer over PostgreSQL; correctness lives in the database transaction, not in application hope.',
      nodes: [
        'Operations console (/) or API client',
        'FastAPI · Pydantic v2 validation',
        'Logging & execution decorators',
        'psycopg 3 connection manager · dict_row',
        'PostgreSQL · row locks, FKs, CHECK constraints',
      ],
    },
    dataFlow: [
      {
        title: 'Place an order — POST /orders',
        body: 'Validate the payload with Pydantic, open a transaction, lock every requested product row in a deterministic order with SELECT … FOR UPDATE, and verify the requested quantity against current stock.',
      },
      {
        title: 'Commit or roll back',
        body: 'If every line is available, insert into orders and order_items and decrement products.quantity before committing. If any line is short, raise and roll back — nothing is deducted — and return 400 with the product name, available and requested quantities.',
      },
      {
        title: 'Read analytics',
        body: 'GET /analytics/top-selling joins order_items with products and ranks by units sold and revenue; GET /analytics/summary returns product count, low-stock count, order count and lifetime revenue in one pass.',
      },
      {
        title: 'Operate from the console',
        body: 'The console at / calls /analytics/summary, /analytics/top-selling, /products, /products/low-stock and /customers, renders KPIs, a filterable inventory table with stock badges, low-stock alerts, and forms to add a product or place an order.',
      },
    ],
    implementation: [
      {
        title: 'Data model & integrity',
        points: [
          'Four tables with foreign keys (orders → customers, order_items → orders/products), CHECK constraints (price ≥ 0, quantity ≥ 0, quantity > 0) and indexes on foreign keys and product stock.',
          'ON DELETE RESTRICT protects ordered products and customers; ON DELETE CASCADE removes line items with their order.',
          'schema.sql is idempotent and scripts/seed_data.py loads a realistic starter catalogue and customers.',
        ],
      },
      {
        title: 'API surface',
        points: [
          'Health, customers, products (list, low-stock, get, create), orders (create, get with line items) and analytics (top-selling, summary).',
          'Custom logging/execution decorator and a context-managed psycopg connection factory keep handlers short and consistent.',
          '/docs and /redoc remain available thanks to FastAPI.',
        ],
      },
      {
        title: 'Operations console',
        points: [
          'Dependency-free single HTML file served by FastAPI at / — no build step, same origin as the API.',
          'Filter by product name, live stock badges (In stock / Low stock / Out of stock), top-selling bars by revenue, low-stock alert list and customer-aware order form.',
          'Added GET /customers and a typed CustomerResponse so the order form only offers real customer ids.',
        ],
      },
    ],
    challenges: [
      {
        title: 'Race conditions on the last unit',
        body: 'Checking stock and then updating it in two statements allows two concurrent orders to pass the check. Locking the product rows with SELECT … FOR UPDATE inside the transaction serialises competing orders and makes the check-then-deduct sequence atomic.',
      },
      {
        title: 'All-or-nothing multi-item orders',
        body: 'An order with several products must never partially succeed. Everything happens in one transaction, so a shortage on the second line rolls back the first line as well.',
      },
      {
        title: 'A useful console without a frontend stack',
        body: 'The first version only had Swagger UI. Rather than adding Node and a build pipeline, I added a single static HTML console served by the API itself, then extended the API with /customers so the form could be complete.',
      },
      {
        title: 'Repository hygiene',
        body: 'A leftover debug script printed the database password to stdout. I removed it, rewrote the README in clean UTF-8 with accurate examples, added a MIT LICENSE, and made the repository public after scanning it for secrets.',
      },
    ],
    results: {
      intro:
        'Verified on 2026-12-15 against a local PostgreSQL instance: database reset, schema applied, seeded, then 8 orders placed through the API and rendered in the console.',
      bullets: [
        '10/10 pytest tests pass, covering health, error cases, invalid product/customer, insufficient stock rollback, successful stock deduction, top-selling and summary analytics.',
        'Console after a clean seed plus 8 real orders: 10 products, 4 low-stock items, 8 orders placed and $2,769.41 lifetime revenue.',
        'Stock levels moved exactly as expected across the 8 orders (e.g. Mechanical Keyboard 42 → 34), confirming atomic deduction.',
        'Playwright check of the console: no console errors, all panels populated from the live API.',
      ],
    },
    screenshots: [
      {
        src: '/projects/smartstock/smartstock-console.png',
        alt: 'SmartStock console with KPI cards, inventory table, new order form, top selling products and low stock alerts',
        caption: 'Operations console served at / after a clean seed and 8 orders — every number comes from the live PostgreSQL database.',
      },
    ],
    run: [
      { label: 'Create database & schema', command: 'psql -U postgres -d smartstock -f schema.sql' },
      { label: 'Seed sample data', command: 'python scripts/seed_data.py' },
      { label: 'Start the API and console', command: 'uvicorn main:app --reload' },
      { label: 'Run tests', command: 'pytest -v' },
    ],
    keywords: ['FastAPI', 'PostgreSQL', 'Transactions', 'Row locks', 'Pydantic', 'REST API'],
  },

  {
    slug: 'kafka-spark-realtime-pipeline',
    category: 'personal',
    order: 4,
    title: 'Kafka + Spark Real-Time Order Pipeline',
    cardTitle: 'Kafka + Spark Real-Time Pipeline',
    tagline:
      'Dual-path order analytics: a low-latency Python consumer for running revenue plus Spark Structured Streaming with event-time windows and a batch parity job.',
    summary:
      'A Dockerised streaming playground: Python producers publish order events to Kafka, a consumer tracks running revenue, and Spark Structured Streaming aggregates them into one-minute tumbling windows while a batch job runs the same style of analysis over 50,000 historical rows.',
    status: 'Verified locally · 2026-12-15',
    statusTone: 'success',
    period: '2025',
    context: 'Personal project',
    role: 'Data engineering — event schema, streaming consumers, Spark jobs, Docker stack',
    repo: `${GH}/kafka-spark-realtime-pipeline`,
    demoNote:
      'Not publicly hosted: the stack needs Docker. Kafka UI, Spark UI and the outputs shown here were captured from a real local run with docker compose.',
    stack: ['Apache Kafka 3.9 (KRaft)', 'Apache Spark 3.5.3', 'Structured Streaming', 'PySpark', 'confluent-kafka', 'Kafka UI', 'Docker Compose'],
    metrics: [
      { value: '50,000', label: 'rows in Spark batch job' },
      { value: '80', label: 'order events published & consumed' },
      { value: '1-min', label: 'tumbling windows · 30 s watermark' },
      { value: '31 s', label: 'Spark application runtime' },
    ],
    cover: '/projects/kafka-spark-realtime-pipeline/kafka-ui.png',
    coverAlt: 'Kafka UI showing the orders topic messages',
    problem:
      'Order analytics usually needs two very different views at once: a near-real-time running revenue figure for operations, and correct, replayable windowed aggregates for reporting. Building both on one ad-hoc script mixes latency concerns with correctness concerns, and hides what is actually flowing through the pipeline.',
    solution:
      'A single KRaft Kafka broker (no ZooKeeper) hosts an orders topic carrying JSON events with an explicit schema. One path is a lightweight confluent-kafka producer/consumer pair that tracks running revenue by category and exits on idle. The second path is Spark Structured Streaming, which reads the same topic, applies a 30-second watermark and one-minute tumbling windows, and writes windowed revenue to the console and Parquet. A companion Spark batch job aggregates 50,000 synthetic sales rows to show the batch side of the same logic, and Kafka UI plus the Spark master UI make the pipeline observable.',
    architecture: {
      caption: 'One Kafka topic feeds two independent consumers; the batch job shares the same order domain for parity checks.',
      nodes: [
        'producer.py · synthetic order events',
        'Kafka 3.9 KRaft · topic: orders',
        'consumer.py · running revenue',
        'Spark Structured Streaming · watermark + windows',
        'Parquet output + console',
        'Spark batch job · 50k sales rows',
        'Kafka UI · Spark UI',
      ],
    },
    dataFlow: [
      {
        title: 'Publish events',
        body: 'producer.py generates realistic orders (order_id, product, category, region, quantity, unit_price, amount, event-time timestamp) and flushes them to the orders topic — 20 events per run in the verification.',
      },
      {
        title: 'Low-latency path',
        body: 'consumer.py joins consumer group orders-analytics, resets to the beginning when needed, prints each delivered order and maintains running revenue per category, then exits after 10 seconds of idle time.',
      },
      {
        title: 'Streaming aggregation',
        body: 'spark_streaming.py reads the topic with the spark-sql-kafka connector, parses the JSON schema, applies a 30-second watermark and groups by one-minute tumbling window and category, writing updates to the console and Parquet every 10 seconds.',
      },
      {
        title: 'Batch parity',
        body: 'scripts/generate_sales.py creates 50,000 sales rows; spark_batch.py filters high-value orders, aggregates revenue, orders and average order value per region and category, writes Parquet and prints the physical plan so the shuffle is visible.',
      },
    ],
    implementation: [
      {
        title: 'Kafka setup',
        points: [
          'KRaft mode with dual listeners: INTERNAL for containers and EXTERNAL on localhost:9092 for host tools.',
          'Kafka UI container for browsing topics, partitions, message payloads and consumer groups.',
          'docker compose profiles: default (broker + UI), pipeline (producer/consumer clients), batch and streaming (Spark cluster + jobs).',
        ],
      },
      {
        title: 'Spark jobs',
        points: [
          'spark_batch.py uses the DataFrame API end to end: filter → groupBy → aggregate → orderBy → Parquet, with adaptive query execution and 4 shuffle partitions for small data.',
          'spark_streaming.py defines an explicit StructType schema instead of relying on inference, so bad payloads do not silently reshape the stream.',
          'The Spark container runs with a writable HOME and Ivy cache so the Kafka connector resolves inside the official image.',
        ],
      },
      {
        title: 'Operations',
        points: [
          'Makefile shortcuts and a troubleshooting section in the README for common Kafka/Spark container issues.',
          'Committed docker-compose.yaml reproduces every component with one command per profile.',
        ],
      },
    ],
    challenges: [
      {
        title: 'Out-of-range offsets after retention',
        body: 'The consumer starting at the beginning hit "offset out of range" once old segments had been purged. The consumer now treats that as a normal reset to the earliest available offset instead of crashing.',
      },
      {
        title: 'Spark image has no writable home',
        body: 'Resolving the Kafka connector with --packages failed because the Spark user could not write to ~/.ivy2. Setting HOME=/tmp and pointing spark.jars.ivy at a writable cache fixed dependency resolution.',
      },
      {
        title: 'Event time versus processing time',
        body: 'Aggregating by arrival time gives wrong windows when events are delayed. The streaming job groups by the event timestamp with a 30-second watermark and 1-minute tumbling windows, matching how late events are handled in production.',
      },
      {
        title: 'Shuffle visibility on small data',
        body: 'Spark defaults to 200 shuffle partitions, which is wasteful for local datasets. Setting shuffle partitions to 4, enabling AQE and printing explain(True) keeps the physical plan readable and fast.',
      },
    ],
    results: {
      intro:
        'Verified on 2026-12-15 with the full Docker stack: Kafka + Kafka UI, then the Spark standalone cluster (master + worker) running both the batch and the streaming jobs.',
      bullets: [
        'Pipeline clients: producer flushed 20 events per run; the consumer printed individual orders and closed with revenue by category — furniture $9,735.00 (7 orders), appliances $7,636.00 (5), electronics $1,114.00 (3), sports $1,110.00 (5), total $19,595.00 over 20 orders.',
        'Kafka UI showed 80 messages in the orders topic after four producer runs, with readable JSON payloads and offsets.',
        'Spark batch: "Loaded 50,000 rows", 20 region × category groups written to data/out/batch_summary as Parquet; the Spark master UI lists sales-batch-analytics as FINISHED in 31 s.',
        'Spark Structured Streaming: batches 1 to 6 progressively updated the 14:16 one-minute window across all four categories (final visible batch: appliances $26,208.00 / 18 orders, electronics $17,638.00 / 16, furniture $14,674.00 / 12, sports $2,128.00 / 14).',
      ],
      terminals: [
        {
          title: 'spark_batch.py — aggregated output',
          text: `Loaded 50,000 rows from data/sales.csv
+----------+-----------+---------+------+---------------+
|region    |category   |revenue  |orders|avg_order_value|
+----------+-----------+---------+------+---------------+
|casablanca|electronics|4380116.0|3399  |1288.65        |
|marrakech |electronics|4318807.0|3387  |1275.11        |
|tangier   |electronics|4274581.0|3327  |1284.82        |
|rabat     |electronics|4266647.0|3354  |1272.11        |
|agadir    |electronics|4176604.0|3313  |1260.67        |
|...       |...        |...      |...   |...            |
|marrakech |sports     |298485.0 |1434  |208.15         |
+----------+-----------+---------+------+---------------+
Wrote parquet -> data/out/batch_summary`,
        },
        {
          title: 'spark_streaming.py — windowed revenue (batch 6)',
          text: `-------------------------------------------
Batch: 6
-------------------------------------------
+-------------------+-------------------+-----------+-------+------+
|window_start       |window_end         |category   |revenue|orders|
+-------------------+-------------------+-----------+-------+------+
|2026-12-15 14:16:00|2026-12-15 14:17:00|appliances |26208.0|18    |
|2026-12-15 14:16:00|2026-12-15 14:17:00|electronics|17638.0|16    |
|2026-12-15 14:16:00|2026-12-15 14:17:00|furniture  |14674.0|12    |
|2026-12-15 14:16:00|2026-12-15 14:17:00|sports     |2128.0 |14    |
+-------------------+-------------------+-----------+-------+------+`,
        },
        {
          title: 'consumer.py — running revenue for 20 orders',
          text: `[consumer] listening on 'orders' as 'orders-analytics'
[consumer] #1    Running Shoes            agadir      $  238.00
[consumer] #2    Mechanical Keyboard      agadir      $  258.00
...
[consumer] #20   Standing Desk            casablanca  $ 1947.00
[consumer] idle timeout reached

=== revenue by category ===
furniture      $   9735.00  (7 orders)
appliances     $   7636.00  (5 orders)
electronics    $   1114.00  (3 orders)
sports         $   1110.00  (5 orders)
TOTAL          $  19595.00  (20 orders)`,
        },
      ],
    },
    screenshots: [
      {
        src: '/projects/kafka-spark-realtime-pipeline/kafka-ui.png',
        alt: 'Kafka UI showing orders topic messages with offsets and JSON payloads',
        caption: 'Kafka UI — the orders topic after producing events: 80 messages, readable JSON payloads, offsets and timestamps.',
      },
      {
        src: '/projects/kafka-spark-realtime-pipeline/spark-ui.png',
        alt: 'Spark master UI listing the completed sales-batch-analytics application',
        caption: 'Spark master UI — worker alive with 8 cores, sales-batch-analytics FINISHED in 31 s.',
      },
    ],
    run: [
      { label: 'Start Kafka + UI', command: 'cp .env.example .env && docker compose up -d' },
      { label: 'Produce & consume events', command: 'docker compose --profile pipeline run --rm producer && docker compose --profile pipeline run --rm consumer' },
      { label: 'Batch job', command: 'python scripts/generate_sales.py --rows 50000 && docker compose --profile batch up -d spark-master spark-worker && docker compose --profile batch run --rm spark-batch' },
      { label: 'Streaming job', command: 'docker compose --profile streaming up spark-streaming  # then run producer again' },
    ],
    keywords: ['Kafka', 'Spark', 'Structured Streaming', 'Event time', 'Docker', 'Parquet', 'KRaft'],
  },

  {
    slug: 'analytics-engine',
    category: 'personal',
    order: 5,
    title: 'Analytics Engine Benchmark',
    cardTitle: 'Analytics Engine Benchmark',
    tagline:
      'Same analytical questions, three engines: Pandas vs Polars vs DuckDB on CSV and Parquet — measured, tested for correctness and charted.',
    summary:
      'A reproducible benchmark harness with a one-command CLI, a correctness test suite and a generated report comparing ingestion and query performance across Pandas, Polars and DuckDB.',
    status: 'Verified locally · 2026-12-15',
    statusTone: 'success',
    period: '2025',
    context: 'Personal project',
    role: 'Data engineering — benchmark design, engines, correctness tests, reporting',
    repo: `${GH}/analytics-engine`,
    demoNote:
      'Not a hosted service: it is a CLI benchmark. Run python run_benchmark.py to regenerate every number and the chart on your own machine.',
    stack: ['Python 3.14', 'Pandas 3.0.6', 'Polars 1.44.2', 'DuckDB 1.5.5', 'PyArrow 25', 'matplotlib', 'pytest'],
    metrics: [
      { value: '100k', label: 'rows per engine & format' },
      { value: '8.0×', label: 'Pandas Parquet vs CSV ingestion' },
      { value: '4.25×', label: 'Polars faster on join + groupBy' },
      { value: '3/3', label: 'correctness tests passing' },
    ],
    cover: '/projects/analytics-engine/benchmark-chart.png',
    coverAlt: 'Benchmark chart comparing query speed and ingestion across Pandas, Polars and DuckDB',
    coverFit: 'contain',
    problem:
      'Arguments about Pandas versus Polars versus DuckDB are usually anecdotal. Choosing an engine and a storage format without measuring on your own workload risks slow pipelines, and switching engines risks silently changing analytical results.',
    solution:
      'A reproducible harness generates synthetic sales and product datasets, writes them as CSV and Parquet, then times ingestion and two analytical workloads (filter + groupBy, join + groupBy) across Pandas, Polars and DuckDB with warm-up and five measured iterations. Results are printed as comparison tables, exported to a two-panel chart, and validated by a pytest suite that asserts the three engines return identical answers. The whole pipeline runs with one command: python run_benchmark.py.',
    architecture: {
      caption: 'One CLI wires generation, three engines, correctness checks and the visual report together.',
      nodes: [
        'src/generator.py · synthetic sales + products',
        'data/ · CSV & Parquet exports',
        'src/benchmarks.py · Pandas / Polars / DuckDB',
        'src/reporter.py · tables + benchmark_chart.png',
        'tests/test_correctness.py · identical results',
        'run_benchmark.py · one-command CLI',
      ],
    },
    dataFlow: [
      {
        title: 'Generate',
        body: 'The generator creates 100,000 sales rows and 50 reference products and writes both formats to data/, so every engine reads byte-identical inputs.',
      },
      {
        title: 'Warm up and measure',
        body: 'Each ingestion and query workload runs once as a warm-up and then five timed iterations; the harness records average latency in milliseconds.',
      },
      {
        title: 'Compare',
        body: 'Every result is expressed relative to the Pandas CSV baseline (speed-up or slow-down) so the trade-offs are readable at a glance.',
      },
      {
        title: 'Verify and report',
        body: 'pytest checks that row counts, group keys and average sale values match across engines within 1e-5, then the reporter renders the chart referenced by the README.',
      },
    ],
    implementation: [
      {
        title: 'Harness design',
        points: [
          'src/benchmarks.py keeps one function per engine and workload, returning uniform result dictionaries so the reporter and tests do not special-case engines.',
          'DuckDB queries run in-process with SQL over the Parquet and CSV files; Pandas and Polars run the equivalent DataFrame operations.',
          'CLI options --rows, --iterations and --chart make larger experiments a single flag away.',
        ],
      },
      {
        title: 'Correctness & reporting',
        points: [
          'tests/test_correctness.py validates row counts, group keys and aggregated values across all three engines.',
          'src/reporter.py prints two aligned tables and generates a two-panel matplotlib chart (query processing speed and ingestion throughput).',
          'README documents the measured numbers, an honest decision matrix, and how to reproduce them.',
        ],
      },
      {
        title: 'Repository',
        points: [
          'Made public after a secret scan; added .gitignore for generated datasets and virtual environments, restored the modular src/ + tests/ structure in git and documented the exact library versions used.',
        ],
      },
    ],
    challenges: [
      {
        title: 'Fair timing',
        body: 'Cold caches and first-call compilation distort single measurements. Each workload includes a warm-up pass and averages five iterations on the same inputs.',
      },
      {
        title: 'DuckDB overhead at small scale',
        body: 'DuckDB was the slowest CSV reader (100 ms vs 49 ms for Pandas) because of type inference, yet faster than Pandas on Parquet and on joins. Reporting both directions instead of a single "winner" keeps the conclusion honest.',
      },
      {
        title: 'Correctness across engines',
        body: 'Each engine returns slightly different column ordering and dtypes. The test suite normalises results and compares keys exactly and floats with a strict tolerance, so a speed-up never comes at the cost of a silent wrong answer.',
      },
      {
        title: 'Reproducible environment',
        body: 'Benchmarks are only meaningful with known versions. The README records the exact Python and library versions from the verification run, and requirements.txt keeps the environment reproducible.',
      },
    ],
    results: {
      intro:
        'Fresh run on 2026-12-15 — Python 3.14.7, pandas 3.0.6, polars 1.44.2, duckdb 1.5.5, PyArrow 25.0.1, 8 logical cores, 5 measured iterations per workload.',
      table: {
        headers: ['Workload', 'Pandas', 'Polars', 'DuckDB'],
        rows: [
          ['Ingest CSV', '48.76 ms (baseline)', '2.99 ms — 16.3× faster', '100.42 ms — 2.1× slower'],
          ['Ingest Parquet', '6.12 ms — 8.0× faster', '3.06 ms — 15.9× faster', '22.82 ms — 2.1× faster'],
          ['Filter + GroupBy', '8.23 ms (baseline)', '2.94 ms — 2.80× faster', '6.56 ms — 1.25× faster'],
          ['Join + GroupBy', '15.22 ms (baseline)', '3.58 ms — 4.25× faster', '8.49 ms — 1.79× faster'],
        ],
        caption: 'All speed-ups are relative to the Pandas baseline for the same workload.',
      },
      bullets: [
        '3/3 correctness tests pass in 1.35 s.',
        'Switching Pandas from CSV to Parquet alone gave an 8× ingestion speed-up.',
        'Polars loaded either format in about 3 ms and led both analytical workloads.',
        'At 100k rows, per-query overhead dominates DuckDB timings; its SQL engine is expected to close the gap as data grows.',
      ],
    },
    screenshots: [
      {
        src: '/projects/analytics-engine/benchmark-chart.png',
        alt: 'Two-panel benchmark chart comparing query processing speed and storage ingestion',
        caption: 'Generated by src/reporter.py during the verified run — query speed and ingestion throughput side by side.',
      },
    ],
    run: [
      { label: 'Install dependencies', command: 'pip install -r requirements.txt' },
      { label: 'Run the benchmark', command: 'python run_benchmark.py' },
      { label: 'Scale it up', command: 'python run_benchmark.py --rows 500000 --iterations 5' },
      { label: 'Verify correctness', command: 'pytest tests/ -v' },
    ],
    keywords: ['Pandas', 'Polars', 'DuckDB', 'Parquet', 'Benchmark', 'PyArrow', 'pytest'],
  },

  // ────────────────────────────────────────────────────────────── ACADEMIC
  {
    slug: 'covoiturage',
    category: 'academic',
    order: 1,
    title: 'Covoiturage — Challenge PFE EMC',
    cardTitle: 'Covoiturage · Challenge PFE EMC',
    tagline:
      'Symfony 7.4 carpooling platform with segment-based seat availability, pessimistic locking against overbooking and an EasyAdmin back office.',
    summary:
      'A regional carpooling web application built for Challenge PFE EMC (Sujet 3): trips are modelled as ordered stops so seats freed mid-route can be resold, and concurrent bookings are serialised with database locks.',
    status: 'Completed · verified locally',
    statusTone: 'success',
    period: '2025 · Challenge PFE EMC (Sujet 3)',
    context: 'Academic — Challenge PFE EMC, Sujet 3',
    role: 'Backend & data model — Symfony, Doctrine, MySQL, Docker, tests',
    repo: `${GH}/covoiturage`,
    demoNote:
      'Not publicly hosted: the application needs MySQL 8 and PHP 8.3. It runs locally through Docker Compose; the screenshots come from the verified local run with a seeded database.',
    stack: ['Symfony 7.4', 'PHP 8.3', 'MySQL 8', 'Doctrine ORM', 'EasyAdmin', 'Twig', 'PHPUnit 12', 'Docker Compose'],
    metrics: [
      { value: '7 entities', label: 'User · City · Vehicle · Trip · TripStop · Booking · Review' },
      { value: '1 seat left', label: 'computed live across the full route' },
      { value: '3 tests', label: 'PHPUnit service tests passing' },
      { value: '5', label: 'Doctrine migrations' },
    ],
    cover: '/projects/covoiturage/covoiturage-search.png',
    coverAlt: 'Covoiturage search results for Agadir to Casablanca showing a trip at 200 MAD',
    problem:
      'A regional carpooling trip is not a single origin–destination pair: passengers join and leave at intermediate stops. Counting seats per trip wastes seats freed mid-route, while ignoring concurrency lets two passengers book the same last seat. The price of a portion also has to stay fair and stable once booked.',
    solution:
      'Trips are modelled as an ordered list of TripStops, each with an arrival time and a cumulative price from the trip origin. Available seats for any requested portion are seatsOffered minus the maximum booked seats on each traversed segment, so a seat freed at Essaouira can be resold for Essaouira → Casablanca. Bookings lock the trip row with PESSIMISTIC_WRITE before validating, store the computed price as a decimal on the booking, and support the full lifecycle: confirmation, cancellation by passenger or driver, payment status and post-trip reviews.',
    architecture: {
      caption: 'Search and booking both derive everything from TripStops — a single source of truth for times, order and price.',
      nodes: [
        'Passenger · search (from, to, date)',
        'TripRepository · trips passing both cities',
        'AvailabilityService · per-segment seat formula',
        'BookingService · pessimistic lock + validation',
        'MySQL 8 · Trip, TripStop, Booking, Review',
        'EasyAdmin back office + Twig UI',
      ],
    },
    dataFlow: [
      {
        title: 'Search a portion',
        body: 'The home page takes a departure city, arrival city and date. Trips are loaded, their stops resolved, and only trips containing both cities in the right order are shown with the price difference between the two stops.',
      },
      {
        title: 'Compute availability',
        body: 'AvailabilityService walks the trip stops, aggregates confirmed booked seats per segment, and returns offered seats minus the maximum load over the segments of the requested portion.',
      },
      {
        title: 'Reserve safely',
        body: 'On POST to /reserver/{id}, BookingService opens a transaction, takes a PESSIMISTIC_WRITE lock on the trip, re-checks availability for the chosen from/to stops and seat count, computes the price (difference of cumulative prices × seats) and persists the booking.',
      },
      {
        title: 'Administer and review',
        body: 'EasyAdmin exposes CRUD for users, vehicles, trips, bookings and reviews; completed trips allow passengers and drivers to leave ratings that feed each user\'s average rating.',
      },
    ],
    implementation: [
      {
        title: 'Domain model',
        points: [
          'Single User entity with roles (admin, driver, passenger) so one person can both drive and ride with one account.',
          'TripStop holds stopOrder (unique per trip), arrivalAt and priceFromStart; Trip owns seatsOffered, status and departure time.',
          'Enums for TripStatus, BookingStatus and PaymentStatus keep state transitions explicit.',
        ],
      },
      {
        title: 'Business rules',
        points: [
          'Seat resale on intermediate segments: places libres = seatsOffered − max(places prises sur les tronçons demandés).',
          'Booking.price is frozen at reservation time and stored as decimal(8,2), never float.',
          'Cancelled bookings release their seats; reviews are unique per booking and author.',
        ],
      },
      {
        title: 'Fixtures, docs & tests',
        points: [
          'AppFixtures seeds six Moroccan cities, eight users, three vehicles and five trips covering every edge case: multi-segment bookings, cancelled-by-passenger, cancelled-by-driver, completed trip with reviews.',
          'docs/MODELE.md (ER diagram + entity dictionary) and docs/DECISIONS.md answer the challenge\'s design questions explicitly.',
          'AvailabilityServiceTest covers the seat calculation rules and passes under PHPUnit 12.',
        ],
      },
    ],
    challenges: [
      {
        title: 'Reselling a seat freed mid-route',
        body: 'A simple booking counter would mark the trip full after three bookings even though two passengers leave at Essaouira. The per-segment maximum formula is the core of the project: in Trip A (3 seats), three confirmed bookings across different portions leave exactly 1 seat available for the full Agadir → Casablanca route.',
      },
      {
        title: 'Concurrent reservations',
        body: 'Two passengers submitting the last seat at the same time must not both succeed. BookingService acquires a PESSIMISTIC_WRITE lock on the trip row inside a transaction before checking availability.',
      },
      {
        title: 'Price fairness and stability',
        body: 'Drivers set cumulative prices per stop; the portion price is the difference between two stops and is frozen in the booking, so later tariff edits never rewrite history.',
      },
      {
        title: 'Environment reproducibility',
        body: 'The stack (PHP 8.3 + Apache, MySQL 8) is defined in docker-compose.yml with a health-checked database, and the committed .env contains only development defaults — no application secret.',
      },
    ],
    results: {
      intro:
        'Verified on 2026-12-15 with the Dockerised stack: build, migrations, fixture load, test suite and a browser session logging in as a seeded passenger.',
      bullets: [
        'Search for Agadir → Casablanca on the trip date returns the seeded trip at 200.00 MAD (driver Youssef, Dacia Logan).',
        'Booking page for the same trip reports "Places disponibles sur tout le trajet : 1" — derived live from three confirmed bookings on different segments of a 3-seat trip.',
        'Logged in as a seeded passenger, clicked Réserver from the results and reached the reservation form with no console errors.',
        'PHPUnit: 3 tests, 3 assertions, OK (with framework notices reported by PHPUnit 12).',
      ],
    },
    screenshots: [
      {
        src: '/projects/covoiturage/covoiturage-search.png',
        alt: 'Search results showing Agadir to Casablanca carpool at 200 MAD',
        caption: 'Search results — Agadir → Casablanca, 200.00 MAD, with the Réserver action.',
      },
      {
        src: '/projects/covoiturage/covoiturage-booking.png',
        alt: 'Booking page for the Agadir to Casablanca trip with stops and seats form',
        caption: 'Booking page — seat count for the whole route is computed per segment: 1 seat left out of 3 offered.',
      },
    ],
    run: [
      { label: 'Start containers', command: 'docker compose up -d --build' },
      { label: 'Install PHP dependencies', command: 'docker compose exec app composer install' },
      { label: 'Migrate & seed', command: 'docker compose exec app php bin/console doctrine:migrations:migrate -n && docker compose exec app php bin/console doctrine:fixtures:load -n' },
      { label: 'Run tests', command: 'docker compose exec app php bin/phpunit' },
    ],
    keywords: ['Symfony', 'PHP', 'MySQL', 'Doctrine', 'Pessimistic locking', 'EasyAdmin', 'Docker'],
  },

  {
    slug: 'learnsight-dropout-prediction',
    category: 'academic',
    order: 2,
    title: 'LearnSight — Big Data Learning Analytics',
    cardTitle: 'LearnSight · Learning Analytics',
    tagline:
      'Kafka → Spark → Apache Hudi lakehouse → Superset platform for student dropout risk on the OULAD dataset.',
    summary:
      'A collaborative academic big-data platform in active development. My contributions focus on the lakehouse layers: Bronze/Silver/Gold jobs, Hudi modelling, data-quality gates, PostgreSQL exports for Superset and Airflow entry points.',
    status: 'In development · group fork',
    statusTone: 'progress',
    period: '2025 – present',
    context: 'Academic — group project (fork of Houcineaberhache/LearnSight)',
    role: 'Lakehouse & orchestration — Bronze/Silver/Gold jobs, quality gates, exports, Docker fixes',
    repo: `${GH}/learnsight-dropout-prediction`,
    upstream: { label: 'Houcineaberhache/LearnSight', href: 'https://github.com/Houcineaberhache/LearnSight' },
    demoNote:
      'Not deployed: the full stack (Kafka, Spark, Hudi, MinIO, Airflow, Superset) is a development environment. The repository explicitly marks the platform as in development.',
    stack: ['Apache Kafka', 'Apache Spark', 'Apache Hudi', 'MinIO', 'Apache Airflow', 'Apache Superset', 'PostgreSQL', 'Docker Compose', 'pytest'],
    metrics: [
      { value: 'Bronze → Gold', label: 'medallion lakehouse layers' },
      { value: '10 test files', label: 'quality checks, DAGs, lakehouse jobs' },
      { value: '6+ sources', label: 'OULAD tables replayed as events' },
      { value: 'In dev', label: 'not claimed as production-ready' },
    ],
    cover: '/projects/learnsight-dropout-prediction/learnsight-architecture.png',
    coverAlt:
      'LearnSight target medallion architecture diagram: OULAD sources, Kafka producers, Spark + Hudi Bronze, Silver and Gold layers on MinIO, Airflow orchestration and Superset',
    coverFit: 'contain',
    diagram: ['OULAD', 'Kafka producers', 'Spark streaming', 'Bronze · MinIO', 'Silver · Hudi', 'Gold · engagement', 'MLlib risk model', 'Superset'],
    problem:
      'Online universities accumulate huge volumes of fine-grained learning events — clicks, assessments, registrations — but turning them into an early dropout-risk signal requires reliable ingestion, layered data quality and scheduled feature engineering that analysts and dashboards can trust.',
    solution:
      'LearnSight (designed and built collaboratively) replays the Open University Learning Analytics Dataset (OULAD) as events through Kafka, lands raw data in a Bronze layer on MinIO, refines it into Hudi Silver tables, and builds Gold engagement features and dropout-risk predictions that feed Superset dashboards. Airflow schedules the lakehouse jobs. The repository is candid that parts of the architecture are still being implemented.',
    architecture: {
      caption: 'Target medallion architecture of the platform; my scope covers the lakehouse jobs, quality gates, exports and orchestration entry points.',
      nodes: [
        'OULAD CSV sources · data/',
        'Python Kafka producers · ingestion/',
        'Spark Bronze ingest · MinIO',
        'Hudi Silver (static + streaming)',
        'Gold weekly engagement features',
        'Quality checks & Postgres export',
        'Airflow weekly DAG · Superset',
      ],
    },
    dataFlow: [
      {
        title: 'Replay OULAD as events',
        body: 'ingestion/ producers read OULAD CSV files (student info, VLE clicks, assessments, evaluations) and publish schema-described JSON events to Kafka topics.',
      },
      {
        title: 'Bronze & Silver with Spark + Hudi',
        body: 'lakehouse/bronze_ingest.py lands raw payloads; silver.py and silver_static.py clean, type and upsert them into Apache Hudi tables using deterministic record keys.',
      },
      {
        title: 'Gold features & quality gates',
        body: 'gold_weekly_engagement.py and silver_to_gold.py derive weekly engagement features; checks.py / quality_checks.py validate completeness and freshness before data moves forward.',
      },
      {
        title: 'Serve analytics',
        body: 'export_gold_to_postgres.py publishes Gold tables to PostgreSQL so Superset can build dashboards; airflow/learnsight_weekly.py chains the stages on a weekly schedule.',
      },
    ],
    implementation: [
      {
        title: 'Lakehouse jobs (my scope)',
        points: [
          'Bronze ingestion, Hudi Silver transforms (streaming and static dimensions) and Gold weekly engagement aggregation.',
          'Data-quality gate module reused across jobs so a failing layer blocks downstream promotion.',
          'Export scripts that push Gold results into PostgreSQL for Superset consumption.',
        ],
      },
      {
        title: 'Orchestration & environment',
        points: [
          'Airflow DAG entry point learnsight_weekly.py plus DAG integrity tests under airflow/.',
          'Docker Compose stack for Kafka, Spark, MinIO, PostgreSQL, Airflow and Superset, with configuration fixes so services start reliably together.',
          'Typed data contracts and documentation in docs/ (architecture, data dictionary, Kafka events, setup guide).',
        ],
      },
      {
        title: 'Testing',
        points: [
          'Ten test modules across tests/, including lakehouse checks, Spark job tests, API tests and DAG tests.',
        ],
      },
    ],
    challenges: [
      {
        title: 'Entry-level Spark jobs that are still testable',
        body: 'Lakehouse jobs were structured around pure transform functions and small typed contracts so logic can be tested without booting the full Kafka + Hudi + MinIO stack.',
      },
      {
        title: 'Hudi upserts on event replays',
        body: 'Replaying producers must not duplicate rows. Silver tables use deterministic record keys and Hudi upsert operations, with pre-combining on the key.',
      },
      {
        title: 'Keeping an honest repository',
        body: 'The README clearly labels planned modules versus implemented ones, and tests and pull-request templates keep the group\'s changes reviewable.',
      },
    ],
    results: {
      intro:
        'This project is a group fork that is still in development. It is presented here as collaborative academic work with a clearly limited personal scope; the full end-to-end stack was not re-run during this portfolio review.',
      bullets: [
        'Repository documentation marks the status as "In Development" and distinguishes target architecture from implemented modules.',
        'My contributions are concentrated in lakehouse/ (Bronze, Silver, Gold, quality checks, Postgres exports), airflow/learnsight_weekly.py and docker-compose fixes.',
        'Codebase includes 10 test modules and a documented data dictionary and event schema for the OULAD replay.',
      ],
    },
    limitations: [
      'Not deployed and not re-run end-to-end in this review — the stack requires a large multi-service Docker environment.',
      'Some modules shown in the architecture diagram (e.g. MLlib risk model, full Superset dashboards) remain in-progress work in the group.',
    ],
    screenshots: [
      {
        src: '/projects/learnsight-dropout-prediction/learnsight-architecture.png',
        alt: 'LearnSight target medallion architecture diagram: OULAD sources, Kafka producers, Spark + Hudi Bronze, Silver and Gold layers on MinIO, Airflow orchestration and Superset',
        caption:
          'Target medallion architecture of the LearnSight group platform (architecture diagram, not a screenshot). Layers marked "my scope" were implemented by me in the group repository; some components remain in progress.',
      },
    ],
    run: [
      { label: 'Configure environment', command: 'cp .env.example .env' },
      { label: 'Start the stack', command: 'docker compose up -d' },
      { label: 'Run the test suite', command: 'pytest -v' },
    ],
    keywords: ['Kafka', 'Spark', 'Apache Hudi', 'Lakehouse', 'Airflow', 'MinIO', 'Superset', 'OULAD'],
  },

  {
    slug: 'supportai-rag-assistant',
    category: 'academic',
    order: 3,
    title: 'SupportAI — Intent Classification & Serving',
    cardTitle: 'SupportAI · NLP Intent Module',
    tagline:
      'NLP module for a customer-support assistant: a 14-intent classifier benchmark (TF-IDF + LogReg, Linear SVM, SBERT embeddings) served through FastAPI in Docker.',
    summary:
      'A collaborative academic project in development. I built the intent-classification module: synthetic dataset builder, a rigorous three-model comparison with grouped cross-validation and an independent manual test set, plus the Dockerised FastAPI inference service.',
    status: 'In development · group fork',
    statusTone: 'progress',
    period: '2025 – present',
    context: 'Academic — group project (fork of Houcineaberhache/Projet-Data-Science-SupportAI)',
    role: 'NLP & serving — dataset builder, model comparison, metrics report, FastAPI + Docker',
    repo: `${GH}/supportai-rag-assistant`,
    upstream: { label: 'Houcineaberhache/Projet-Data-Science-SupportAI', href: 'https://github.com/Houcineaberhache/Projet-Data-Science-SupportAI' },
    demoNote:
      'Not deployed: this is the NLP classification service of a larger in-development platform. The metrics and confusion matrix shown come from the report committed in ml/nlp/reports/.',
    stack: ['Python', 'scikit-learn', 'TF-IDF', 'Linear SVM', 'sentence-transformers (SBERT)', 'FastAPI', 'Docker', 'pytest'],
    metrics: [
      { value: '14', label: 'support intents + out_of_scope' },
      { value: '0.843', label: 'best manual-test accuracy (Linear SVM)' },
      { value: '0.738', label: 'best grouped-CV F1 macro (SBERT)' },
      { value: '140', label: 'independent manual test sentences' },
    ],
    cover: '/projects/supportai-rag-assistant/confusion-matrix.png',
    coverAlt: 'Confusion matrix for the SBERT + logistic regression intent classifier on the manual test set',
    coverFit: 'contain',
    problem:
      'A customer-support assistant must first understand what a message is about — order tracking, refunds, technical support, account privacy and ten other intents — across English, French and Moroccan darija. Training on template-generated sentences and reporting a random-split accuracy gives a flattering but meaningless score.',
    solution:
      'I built the dataset builder (intent templates with noise and language variants) and compared three model families under an honest protocol: grouped cross-validation by template, plus an independent manual test set of 140 sentences (10 per intent, including 24 darija). The comparison is shipped with a metrics report and confusion matrix, and the winning lightweight pipeline is wrapped in a FastAPI service with a Docker image and a backend contract test.',
    architecture: {
      caption: 'Dataset builder → grouped CV model selection → Dockerised FastAPI inference used by the platform backend.',
      nodes: [
        'Intent templates + noise · build_dataset.py',
        'train.csv · intents.json',
        'Grouped CV · TF-IDF LR / SVM vs SBERT',
        'reports/metrics.json + confusion matrix',
        'FastAPI /predict · inference.py',
        'Docker image · ml/nlp/Dockerfile',
      ],
    },
    dataFlow: [
      {
        title: 'Build the dataset',
        body: 'build_dataset.py renders multilingual intent templates (EN / FR / darija) with controlled noise into train.csv, and keeps an independent test_manual.csv that never participates in training.',
      },
      {
        title: 'Compare models honestly',
        body: 'train.py evaluates TF-IDF + Logistic Regression, TF-IDF + Linear SVM and multilingual SBERT embeddings + Logistic Regression with GroupKFold by template, then scores each on the manual test set and a 20-sentence pilot.',
      },
      {
        title: 'Report',
        body: 'metrics.json, errors_test_manual.csv and confusion_matrix_best.png capture accuracy, macro precision/recall/F1, per-language scores and the errors for review.',
      },
      {
        title: 'Serve',
        body: 'inference.py loads the selected pipeline; api/main.py exposes a typed prediction endpoint in Docker, and test_backend_contract.py verifies the response shape expected by the platform backend.',
      },
    ],
    implementation: [
      {
        title: 'Dataset & protocol',
        points: [
          '14 support intents plus an out_of_scope class; templates with language variants and noise.',
          'GroupKFold by template prevents near-duplicate sentences from leaking between train and validation folds.',
          'Manual test set written independently of the templates; per-language accuracy reported separately.',
        ],
      },
      {
        title: 'Models & results',
        points: [
          'Default served model: TF-IDF + Linear SVM — no PyTorch, small image, best manual-test accuracy.',
          'Optional SBERT build flag (WITH_SBERT=1) serves the embedding model, which wins grouped CV.',
          'Documented uncertainty: with 140 test sentences the gap between models is within ±6 points, so all three are statistically indistinguishable.',
        ],
      },
      {
        title: 'Honest limitations',
        points: [
          'Synthetic training data limits external validity; darija in Latin script remains hard for pretrained embeddings (0.54 accuracy vs 0.96 for the SVM, likely inflated by shared vocabulary).',
          'Retrieval, BM25 and the RAG generation parts of the platform are separate modules; the RAG directory is still planned/being built by the team.',
        ],
      },
    ],
    challenges: [
      {
        title: 'Leakage from template-generated data',
        body: 'A random split put near-identical sentences in train and test, inflating accuracy. Switching to grouped cross-validation by template exposed the real generalisation gap.',
      },
      {
        title: 'Darija with no standard spelling',
        body: 'Darija is written in Latin script with non-standardised spelling and little data. Multilingual SBERT embeddings scored only 0.54 on darija while reaching 0.97 in English, so the trade-off is documented rather than hidden.',
      },
      {
        title: 'Choosing what to ship',
        body: 'The CV winner (SBERT) needs PyTorch and model downloads. The served default is TF-IDF + Linear SVM: 0.843 manual accuracy, a fraction of the image size, and no network dependency; SBERT stays available behind a build argument.',
      },
    ],
    results: {
      intro:
        'Results from the committed report (ml/nlp/reports/metrics.json), produced with real multilingual SBERT embeddings on Google Colab.',
      table: {
        headers: ['Model', 'Grouped CV F1 macro', 'Manual test accuracy (140)', 'Manual test F1 macro', 'Pilot-20 accuracy'],
        rows: [
          ['TF-IDF + Logistic Regression', '0.698', '0.836', '0.834', '0.95'],
          ['TF-IDF + Linear SVM', '0.722', '0.843', '0.842', '0.95'],
          ['SBERT embeddings + LogReg', '0.738', '0.829', '0.827', '0.90'],
        ],
        caption: 'The CV winner and the manual-test winner differ; with 140 test sentences the gap is inside the ±6-point uncertainty band.',
      },
      bullets: [
        'Per-language manual-test accuracy: SBERT 0.97 EN / 0.81 FR / 0.54 darija; Linear SVM 0.75 EN / 0.88 FR / 0.96 darija (likely inflated by shared template vocabulary).',
        'Error overlap is limited — only 5 of 22 / 24 errors are shared between the two models, which makes a simple probability ensemble a promising next step.',
        'The service ships as a Docker image with a pytest suite covering the API and the backend contract.',
      ],
    },
    limitations: [
      'The overall SupportAI platform (BM25 retrieval, ChromaDB, RAG generation, Next.js frontend) is still in development by the group; this page only claims the NLP intent module.',
      'Training data is synthetic and the manual test set is small, as documented in ml/nlp/README.md.',
    ],
    screenshots: [
      {
        src: '/projects/supportai-rag-assistant/confusion-matrix.png',
        alt: 'Confusion matrix for the embedding + logistic regression classifier on the manual test set',
        caption: 'Confusion matrix for embed_lr on the manual test set, committed in ml/nlp/reports/.',
      },
    ],
    run: [
      { label: 'Train and compare models', command: 'see ml/nlp/README.md (Colab notebook notebooks/model_comparison.ipynb)' },
      { label: 'Build the serving image', command: 'docker build -t supportai-nlp ml/nlp' },
      { label: 'Run tests', command: 'pytest ml/nlp/tests -v' },
    ],
    keywords: ['NLP', 'Intent classification', 'scikit-learn', 'TF-IDF', 'SBERT', 'FastAPI', 'Docker'],
  },

  {
    slug: 'roomiq-smarthotel',
    category: 'academic',
    order: 4,
    title: 'RoomIQ — Smart Hotel Intelligence',
    cardTitle: 'RoomIQ · Smart Hotel',
    tagline:
      'Django + scikit-learn platform with an ESP32 simulator: live room telemetry, 5-class anomaly classification and automated safety actions.',
    summary:
      'An academic IoT / AI / Web project: a Django dashboard polls six simulated hotel rooms every two seconds, a Random Forest classifier labels each reading, and abnormal states drive LEDs, door and AC automation. I documented the architecture, API and limitations and added the missing requirements file.',
    status: 'Verified locally · 2026-12-15',
    statusTone: 'success',
    period: '2025',
    context: 'Academic project — Master ADIA',
    role: 'IoT / AI / Web — Django backend, ML inference pipeline, simulator, documentation',
    repo: `${GH}/RoomIQ-SmartHotel`,
    demoNote:
      'Not publicly hosted: the dashboard is a Django development server with an in-memory simulator. It runs locally after migrate + createsuperuser; screenshots come from the verified local run.',
    stack: ['Django 5.2', 'scikit-learn 1.8', 'Random Forest', 'Isolation Forest', 'pandas', 'joblib', 'SQLite', 'ESP32 simulator'],
    metrics: [
      { value: '6 rooms', label: '101–106 polled every 2 s' },
      { value: '5 classes', label: 'Normal · Fire · HVAC_Fail · Party · Window_Open' },
      { value: '12 features', label: 'raw sensors + deltas + rolling means' },
      { value: '6 sensors', label: 'temp · humidity · CO2 · light · sound · PIR' },
    ],
    cover: '/projects/roomiq-smarthotel/roomiq-dashboard.png',
    coverAlt: 'RoomIQ dashboard showing six hotel rooms with live temperature, humidity, CO2, sound and control buttons',
    problem:
      'Hotel rooms are full of cheap sensors, but raw readings do not tell staff whether a room is comfortable, whether a party is starting, or whether a fire is breaking out. A useful system has to turn noisy multi-sensor telemetry into a small set of actionable states and act on them immediately.',
    solution:
      'RoomIQ combines an ESP32 telemetry simulator, a Django backend and a trained scikit-learn pipeline. Each update is appended to a short per-room history; the view derives 12 features (current sensors, deltas and rolling means), scales them and asks a Random Forest classifier which of five operational states the room is in. Abnormal classes raise an AI alert and override actuators: red LED on, door opened for Fire or locked for Party; faulty readings (-999) flag the sensor and skip inference. A luxury-dark dashboard shows every room live and lets staff control AC, door and LEDs.',
    architecture: {
      caption: 'Telemetry flows from the simulator into Django; the ML pipeline labels each reading and drives the automation state.',
      nodes: [
        'ESP32 simulator · simulate_esp32.py',
        'POST /api/v1/update_sensors',
        'Feature builder · deltas + rolling means',
        'StandardScaler + RandomForest (5 classes)',
        'Automation rules · LED / door / AC',
        'In-memory room state · GET all_status',
        'Django dashboard · polls every 2 s',
      ],
    },
    dataFlow: [
      {
        title: 'Ingest telemetry',
        body: 'The simulator posts JSON readings for six rooms every second (temperature, humidity, CO2, light, sound, PIR), optionally forcing anomalies such as Fire or sensor faults (-999).',
      },
      {
        title: 'Featurise and classify',
        body: 'The view keeps the last three readings per room, computes temperature/humidity/CO2 deltas and rolling means, aligns the 12 model features, scales them and predicts one of Normal, Fire, HVAC_Fail, Party or Window_Open.',
      },
      {
        title: 'Automate',
        body: 'A non-normal prediction sets ai_alert, switches the room to red LED and applies the safety action for that class; a return to Normal and healthy readings resets to green. The response also returns predicted_class for the simulator log.',
      },
      {
        title: 'Display and control',
        body: 'The dashboard polls /api/v1/rooms/all_status every two seconds, marks rooms offline after 15 s without data, and posts control actions to /api/v1/rooms/<id>/control for door and LEDs.',
      },
    ],
    implementation: [
      {
        title: 'Backend',
        points: [
          'dashboard/views.py holds the model loading, sliding-window feature engineering, five-class label mapping, offline detection and control endpoints.',
          'Models are loaded once at startup from joblib artifacts: random_forest.joblib, scaler.joblib, model_features.joblib (Isolation Forest packaged as well).',
          'SQLite models (Room, SensorData, Alert) exist and migrations run cleanly; the live endpoint keeps state in memory for responsiveness.',
        ],
      },
      {
        title: 'Frontend',
        points: [
          'Server-rendered Django templates with a luxury hotel theme: floor dashboard, rooms, energy, AI analytics, alerts, settings and ESP32 hardware bench simulator.',
          'Dashboard cards show occupancy, sensor health, AI alerts and per-room readings with control buttons wired to the JSON API.',
        ],
      },
      {
        title: 'Documentation added in this review',
        points: [
          'Rewrote the one-line README into full project documentation: overview, component map, features, architecture, API reference, quickstart and an honest limitations section.',
          'Added the missing requirements.txt (Django 5.2, scikit-learn 1.8 pinned to the training version, pandas, joblib, requests) so the project can be installed from a clean clone.',
        ],
      },
    ],
    challenges: [
      {
        title: 'Raw sensors are noisy signals',
        body: 'A single reading can mislead the classifier; the pipeline feeds short-term deltas and rolling means alongside instantaneous values so trends such as a fast temperature and CO2 rise are visible to the model.',
      },
      {
        title: 'Faulty sensors versus silent drift',
        body: 'The simulator sends -999 for failed reads. The backend detects the magic value, marks sensor_health as FAULTY and skips inference instead of raising a false fire alert from garbage input.',
      },
      {
        title: 'Model version mismatch',
        body: 'The committed joblib artifacts were trained with scikit-learn 1.8 and warn when unpickled with newer versions; pinning scikit-learn >=1.8,<1.9 in requirements.txt keeps the runtime aligned with the models.',
      },
      {
        title: 'Saying what is real and what is not',
        body: 'The AI Analytics template page renders static illustrative figures while live classification comes from the dashboard and update endpoint. The README states this explicitly, and the portfolio only shows screens taken from live views.',
      },
    ],
    results: {
      intro:
        'Verified on 2026-12-15 in a fresh Python 3.11 environment: migrations applied, superuser created, server started with the model loaded, ESP32 simulator running and dashboard captured with Playwright.',
      bullets: [
        'Startup log: "[OK] Multi-Class ML Model loaded successfully." with 12 input features confirmed.',
        'Live dashboard displayed six rooms streaming data — occupancy 3/6, sensor health 100%, 0 active AI alerts, per-room temperatures 20.6–23.4 °C, humidity 49.2–58.8 %, CO2 387–428 ppm.',
        'Playwright browser session logged in as hotel manager and captured dashboard, simulator, analytics and energy views with no console errors.',
        'Every repository change was verified: README and requirements.txt pushed, project installable from a clean clone.',
      ],
    },
    limitations: [
      'Live telemetry state is held in memory, and the Alert / SensorData models are not yet persisted from the live endpoint.',
      'The AI Analytics page figures are illustrative placeholder / seeded template values, not computed metrics.',
    ],
    screenshots: [
      {
        src: '/projects/roomiq-smarthotel/roomiq-dashboard.png',
        alt: 'RoomIQ dashboard with six room cards showing live readings and control buttons',
        caption: 'Live dashboard during the verified run — six rooms streaming telemetry through the ESP32 simulator.',
      },
      {
        src: '/projects/roomiq-smarthotel/roomiq-simulator.png',
        alt: 'RoomIQ ESP32 hardware bench simulator page with circuit layout and manual injection controls',
        caption: 'ESP32 Hardware Bench — the built-in simulator used to inject readings and anomalies.',
      },
    ],
    run: [
      { label: 'Install dependencies', command: 'pip install -r requirements.txt' },
      { label: 'Set up database & login', command: 'python manage.py migrate && python manage.py createsuperuser' },
      { label: 'Run the server', command: 'python manage.py runserver 127.0.0.1:8000' },
      { label: 'Feed telemetry', command: 'python simulate_esp32.py' },
    ],
    keywords: ['Django', 'scikit-learn', 'Random Forest', 'IoT', 'ESP32', 'Anomaly detection', 'Dashboard'],
  },

  {
    slug: 'nanogpt-scaling-laws',
    category: 'academic',
    order: 5,
    title: 'nanoGPT — Scaling Laws on Shakespeare',
    cardTitle: 'nanoGPT · Scaling Laws',
    tagline:
      'Six controlled training runs of a small GPT-style Transformer trained from scratch, measuring how model size and data quantity move loss and perplexity.',
    summary:
      'A collaborative deep-learning project (in development) studying empirical scaling behaviour of a character-level GPT on the Shakespeare corpus. My contributions: the character tokenizer, the data-preparation pipeline and the test suite; the experiment outputs in results/ are real training runs done on Google Colab.',
    status: 'In development · group fork',
    statusTone: 'progress',
    period: '2025 – present',
    context: 'Academic — group project (fork of Houcineaberhache/nanoGPT-Scaling-Laws)',
    role: 'Data pipeline & tests — character tokenizer, dataset preparation, pytest suite',
    repo: `${GH}/nanogpt-scaling-laws`,
    upstream: { label: 'Houcineaberhache/nanoGPT-Scaling-Laws', href: 'https://github.com/Houcineaberhache/nanoGPT-Scaling-Laws' },
    demoNote:
      'Not a hosted app: training was done on Google Colab and all metrics, figures and generated samples are committed under results/.',
    stack: ['PyTorch', 'nanoGPT-style Transformer', 'Character tokenizer', 'Google Colab', 'pytest', 'matplotlib'],
    metrics: [
      { value: '6', label: 'controlled experiments (E1–E6)' },
      { value: '828k / 4.8M', label: 'Small vs Medium parameters' },
      { value: '5.71', label: 'best test perplexity (E6)' },
      { value: '12.22', label: 'bigram baseline perplexity' },
    ],
    cover: '/projects/nanogpt-scaling-laws/scaling-model.png',
    coverAlt: 'Line chart of test loss versus parameter count for 25%, 50% and 100% of training data',
    coverFit: 'contain',
    problem:
      'Larger models are assumed to be better, but under a fixed compute budget the real questions are quantitative: how much does loss drop when the model doubles, how much comes from adding data, and when does extra capacity simply memorise the training set?',
    solution:
      'The group trained a small GPT-style Transformer from scratch on character-level Shakespeare in a 2 × 3 grid: two model sizes (Small 828,672 parameters, Medium 4,804,096 parameters) crossed with three training-data fractions (25 %, 50 %, 100 %), 5,000 iterations each, plus a bigram baseline. Loss, perplexity, best iteration, training time, learning curves and generated dialogue samples were recorded for every run and analysed against model size and data quantity.',
    architecture: {
      caption: 'From corpus to scaling analysis: the data pipeline I worked on feeds the training loop; results land in committed CSV + figure artifacts.',
      nodes: [
        'Shakespeare corpus',
        'Character tokenizer (src/data/tokenizer.py)',
        'prepare.py · train / val / test splits',
        'nanoGPT Transformer · Small & Medium',
        'Training on Google Colab · 5,000 iters',
        'Evaluation · loss & perplexity',
        'results/ · metrics CSV + 6 figures',
      ],
    },
    dataFlow: [
      {
        title: 'Tokenise',
        body: 'The character tokenizer builds a vocabulary from the Shakespeare corpus and maps text to integer ids; encode/decode round-trips are covered by the test suite.',
      },
      {
        title: 'Prepare splits',
        body: 'prepare.py writes train / validation / test binary splits; the 25 %, 50 % and 100 % training fractions used by the experiments are derived from the training split only.',
      },
      {
        title: 'Train each configuration',
        body: 'Each experiment trains for 5,000 iterations on Google Colab, logging training and validation loss, checkpoints and generated text samples.',
      },
      {
        title: 'Evaluate and plot',
        body: 'The best validation checkpoint is scored on the test split; results are consolidated in results/metrics/final_experiment_summary.csv and six figures under results/figures/.',
      },
    ],
    implementation: [
      {
        title: 'My contributions',
        points: [
          'Character-level tokenizer (src/data/tokenizer.py): vocabulary construction, encode/decode with safe handling of unknown characters.',
          'Data-preparation pipeline (src/data/prepare.py) that turns the raw corpus into reproducible train/validation/test splits.',
          'Test suite covering the data pipeline, batch loading, checkpoints and training steps.',
        ],
      },
      {
        title: 'Experiment design',
        points: [
          'Small model: 828,672 parameters; Medium model: 4,804,096 parameters (about 5.8× larger).',
          'Data fractions 25 %, 50 %, 100 %; 5,000 iterations per run; bigram model on 100 % data as a non-neural baseline.',
          'Artifacts committed: E1–E6 metrics CSV, final summary, test evaluation, generations and learning-curve plots.',
        ],
      },
    ],
    challenges: [
      {
        title: 'Overfitting appears at the extreme corner',
        body: 'In E4 (Medium model, 25 % data) training loss fell to 0.458 while validation loss bottomed at 1.963 around iteration 2,250 and rose to 2.570 by the end — a clear overfitting gap. The same model with 100 % data (E6) kept improving to a 1.465 validation loss.',
      },
      {
        title: 'Data matters more than raw capacity here',
        body: 'Medium with 25 % data (test loss 2.091) is slightly worse than Small with 100 % data (1.889): adding parameters without adding data did not help. The best result needs both — Medium on 100 % data reached 1.743 test loss.',
      },
      {
        title: 'Reproducibility on free Colab',
        body: 'Training on ephemeral Colab runtimes required checkpointing, deterministic splits and committed metrics so every claim in the report can be traced back to a CSV row and figure.',
      },
    ],
    results: {
      intro:
        'Test-split results from results/metrics/final_experiment_summary.csv and test_evaluation.csv committed in the repository.',
      table: {
        headers: ['Run', 'Model', 'Data', 'Parameters', 'Best val loss', 'Test loss', 'Test perplexity'],
        rows: [
          ['E1', 'Small', '25 %', '828,672', '2.004', '2.107', '8.22'],
          ['E2', 'Small', '50 %', '828,672', '1.931', '2.042', '7.70'],
          ['E3', 'Small', '100 %', '828,672', '1.674', '1.889', '6.61'],
          ['E4', 'Medium', '25 %', '4,804,096', '1.963', '2.091', '8.09'],
          ['E5', 'Medium', '50 %', '4,804,096', '1.815', '1.961', '7.11'],
          ['E6', 'Medium', '100 %', '4,804,096', '1.465', '1.743', '5.71'],
          ['Baseline', 'Bigram', '100 %', '4,225', '—', '2.503', '12.22'],
        ],
        caption: 'Lower is better. Every neural configuration beats the bigram baseline; E6 is best overall.',
      },
      bullets: [
        'Scaling data from 25 % to 100 % improved test loss for both model sizes and cut the overfitting gap for the Medium model from +0.607 to +0.278 (final validation minus training loss).',
        'Scaling the model at 100 % data improved test perplexity from 6.61 (Small) to 5.71 (Medium); at 25 % data it barely moved (8.22 → 8.09).',
        'Generated samples (results/generations/generated_samples.txt) show the expected progression from noisy character sequences in early runs to speaker-labelled dialogue in later ones.',
      ],
    },
    limitations: [
      'Character-level Shakespeare is a small, specialised corpus; absolute numbers do not transfer to larger tokenizers or corpora.',
      'Experiments trained for a fixed 5,000 iterations, not at compute-optimal token budgets, so the curves describe this budget only.',
      'The repository is marked In Development; my personal scope is the tokenizer, data preparation and tests, while the experiment runs were a group effort.',
    ],
    screenshots: [
      {
        src: '/projects/nanogpt-scaling-laws/scaling-model.png',
        alt: 'Test loss versus parameter count for three training-data fractions',
        caption: 'Scaling with model size — test loss falls with more parameters, and much more when data is added (results/figures/scaling_model.png).',
      },
      {
        src: '/projects/nanogpt-scaling-laws/validation-loss.png',
        alt: 'Validation loss curves for all six experiments',
        caption: 'Validation loss across all six experiments (results/figures/validation_loss_all.png).',
      },
      {
        src: '/projects/nanogpt-scaling-laws/training-loss.png',
        alt: 'Training loss curves for all six experiments',
        caption: 'Training loss across all six experiments — E4 separates visibly from its validation curve (results/figures/training_loss_all.png).',
      },
    ],
    run: [
      { label: 'Inspect the results', command: 'results/metrics/final_experiment_summary.csv · results/figures/ · results/generations/' },
      { label: 'Prepare data', command: 'python src/data/prepare.py' },
      { label: 'Run tests', command: 'pytest -v' },
      { label: 'Training notebook', command: 'Google Colab — see notebooks/' },
    ],
    keywords: ['PyTorch', 'Transformers', 'nanoGPT', 'Scaling laws', 'Tokenizer', 'Perplexity', 'pytest'],
  },
];

export const personalProjects = projects.filter((p) => p.category === 'personal');
export const academicProjects = projects.filter((p) => p.category === 'academic');

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
