const { PLACEMENT, DISCLAIMER, ADDRESS, PHONE_DISPLAY, CREDENTIAL, AFFILIATIONS } = require("./site");

const COURSE_FAQS = [
  {
    q: "What are the batch timings?",
    a: "Weekend batches meet at the Thane West campus. The centre is open Monday to Friday from 10:30 to 19:30 and Saturday from 10:30 to 17:30, and it is closed on Sunday. A clock-by-clock class grid is not printed here; the open weekend sitting is confirmed when you book a demo.",
  },
  {
    q: "Is there a weekend schedule?",
    a: "Yes. The classroom batches are weekend batches for graduates and working professionals. Weekday hours are for visits and phone calls, not a second full-time weekday programme.",
  },
  {
    q: "What are the prerequisites?",
    a: "Finish 10+2 and be comfortable on a computer. Coding experience helps. Where a section needs code, the faculty covers the basics. A prior data engineering job is not required.",
  },
  {
    q: "What is the IIT Patna certificate?",
    a: `The six-month programme awards the ${CREDENTIAL} when you complete it. That is the institute credential for this classroom programme. Separate vendor exams are your own decision and are not awarded by this page.`,
  },
  {
    q: "How do I reach the Thane campus?",
    a: `The classroom is at ${ADDRESS}. Thane station and the Eastern Express Highway are the usual approaches. Ask for the Awfis reception on the second floor if the building is new to you.`,
  },
  {
    q: "How does the placement process work?",
    a: `The published support is ${PLACEMENT}. ${DISCLAIMER} After those conditions are met, the desk reviews your resume and projects, runs mocks, and arranges the five interview processes.`,
  },
];

function course(spec) {
  return {
    kind: "course",
    showAlumni: true,
    showCohort: true,
    faqs: COURSE_FAQS,
    ...spec,
  };
}

const pages = [
  course({
    path: "/data-engineering-agentic-ai",
    showCloudAIContext: true,
    title: "Data Engineering & Agentic AI Course in Mumbai | DEI",
    description:
      "Six-month weekend classroom in Thane West for cloud data engineering and agentic AI, with the IIT Patna Vishlesan iHub certificate.",
    h1: "Cloud Data Engineering & Agentic AI Course with Placement",
    leadTopic: "the Cloud Data Engineering and Agentic AI course",
    track: "Cloud Data Engineering & Agentic AI",
    answer:
      "Data Engineering Institute teaches a six-month weekend classroom programme in Thane West for working professionals from Mumbai and Navi Mumbai. Live sessions cover cloud data engineering and agentic AI, with more than thirty live classes, ten projects and a capstone. Learners who finish receive the IIT Patna Vishlesan iHub certificate. Classes meet onsite at the Awfis campus.",
    intro: [
      "The public programme page describes one six-month calendar, taught in person, with more than thirty live classes and ten projects plus a capstone. It does not label a separate four-month cloud block and a two-month agentic block. Early weeks centre on SQL, Python, warehouses and cloud pipelines. Agentic workflows are named from the later weeks, and the published months after that cover practical generative tooling, agentic ecosystems and career work.",
      `Career support on this programme is ${PLACEMENT}. ${DISCLAIMER}`,
    ],
    sections: [
      {
        h2: "Published module outline",
        paragraphs: [
          "Weeks 1 and 2 on the published outline are SQL and Python for data engineering, including a first pipeline into an analytics table. Weeks 3 and 4 move through models, APIs and the tools used to run those pipelines. Week 5 asks you to build a small application without hiding the calls inside a heavy framework.",
          "Weeks 6 and 7 are the cloud and Spark block across AWS, Azure and GCP. Weeks 8 and 9 are warehousing with Snowflake and BigQuery. Weeks 10 and 11 are orchestration, including Airflow. Week 12 names agentic workflows with LangGraph and the capstone. The later published months continue practical tooling, agentic systems and portfolio work.",
        ],
        table: {
          caption: "Cloud data engineering and agentic AI outline, as published for the six-month classroom",
          headers: ["When", "Focus", "You practise"],
          rows: [
            ["Weeks 1-2", "SQL and Python", "A first pipeline into an analytics table"],
            ["Weeks 3-5", "APIs and small apps", "Calls, parsing and a simple interface"],
            ["Weeks 6-7", "Spark and cloud", "AWS, Azure and GCP data jobs"],
            ["Weeks 8-9", "Warehousing", "Snowflake and BigQuery models"],
            ["Weeks 10-11", "Orchestration", "Scheduled pipelines, including Airflow"],
            ["Week 12 onward", "Agentic work and capstone", "LangGraph workflows and a portfolio project"],
          ],
        },
      },
      {
        h2: "Who the weekend room is for",
        paragraphs: [
          "The batch is for graduates and working professionals who can attend onsite in Thane West on weekends. If your gap is pipelines, modelled tables and the agent layer that sits on top of them, this is the programme. The demo call is where you match that gap to the open sitting.",
        ],
      },
    ],
  }),
  course({
    path: "/azure-data-engineering-course-mumbai",
    title: "Azure Data Engineering & ADF Course in Mumbai | DEI",
    description:
      "Weekend Azure Data Factory, Synapse, Databricks and ADLS Gen2 training at the Thane West campus, inside the six-month classroom.",
    h1: "Azure Data Engineering & Data Factory Training in Mumbai",
    leadTopic: "the Azure Data Engineering and Data Factory course",
    track: "Azure Data Engineering",
    answer:
      "The Azure data engineering course is the weekend classroom track for Azure Data Factory, Synapse, Azure Databricks, ADLS Gen2 and PySpark, taught at the Thane West campus. Pipeline deployment and release flow for data jobs sit in the same six-month programme as the cloud data engineering and agentic AI work. The certificate for the programme is IIT Patna Vishlesan iHub.",
    intro: [
      "This page is the Azure depth inside the Thane West classroom, not a separate city or a separate certificate. You build pipelines in Data Factory, land files in ADLS Gen2, transform them with PySpark on Azure Databricks, and query the result in Synapse.",
      `The programme credential remains the ${CREDENTIAL}. ${PLACEMENT}. ${DISCLAIMER}`,
    ],
    sections: [
      {
        h2: "Azure tools in the weekend lab",
        paragraphs: [
          "A typical lab starts with a raw drop in ADLS Gen2, moves through a Data Factory pipeline, and lands a curated table a Synapse query can trust. Azure Databricks is where the PySpark transform lives when the volume or the join no longer fits a simple copy activity. The release step is the same habit you will need at work: a pipeline that a teammate can rerun without sitting beside you.",
        ],
        table: {
          caption: "Azure data engineering tools practised in the Thane West weekend classroom",
          headers: ["Tool", "What you use it for", "Lab outcome"],
          rows: [
            ["Azure Data Factory", "Orchestrate copies and transforms", "A rerunnable pipeline"],
            ["ADLS Gen2", "Store raw and curated files", "A clear lake layout"],
            ["Azure Databricks", "PySpark transforms", "A notebook someone else can rerun"],
            ["Synapse", "Query the curated tables", "SQL a reviewer can read"],
            ["Release flow", "Move a data job forward", "A repeatable deployment path"],
          ],
        },
      },
    ],
  }),
  course({
    path: "/gcp-data-engineering-course-mumbai",
    title: "GCP Data Engineering & BigQuery Training in Mumbai | DEI",
    description:
      "BigQuery, Dataflow, Dataproc, Pub/Sub, Composer and Vertex AI pipelines, taught on weekends at the Thane West classroom.",
    h1: "GCP Data Engineering & BigQuery Course in Mumbai",
    leadTopic: "the GCP Data Engineering and BigQuery course",
    track: "GCP Data Engineering",
    answer:
      "GCP data engineering at Data Engineering Institute is a weekend onsite class in Thane West covering BigQuery, Dataflow, Dataproc, Pub/Sub, Composer and Vertex AI pipelines. You learn how a table, a stream and a scheduled job fit together on Google Cloud. The work sits inside the six-month programme that awards the IIT Patna Vishlesan iHub certificate.",
    intro: [
      "BigQuery is the warehouse you model. Dataflow and Dataproc are the processing choices, batch or stream. Pub/Sub carries events. Composer, which is managed Airflow, is how the jobs stay on a schedule. Vertex AI pipelines are the handoff when a governed table has to feed a model workflow, still as engineering work.",
    ],
    sections: [
      {
        h2: "Google Cloud pieces in class",
        paragraphs: [
          "The lab bias is toward a dataset you can explain: partitions, a scheduled query or a Dataflow job, and a Composer DAG that fails in a way you can see. Vertex AI pipelines come after the table is trustworthy, not instead of it.",
        ],
        table: {
          caption: "GCP data engineering scope for the Mumbai weekend classroom",
          headers: ["Service", "Role in the lab", "Skill you leave with"],
          rows: [
            ["BigQuery", "Warehouse and SQL", "Partitioned, reviewable tables"],
            ["Dataflow", "Stream and batch processing", "A job you can rerun"],
            ["Dataproc", "Spark clusters", "Cluster work when Spark is the tool"],
            ["Pub/Sub", "Event transport", "A topic with a consumer"],
            ["Composer", "Managed Airflow", "A DAG on a schedule"],
            ["Vertex AI pipelines", "Governed model handoff", "A pipeline fed by your tables"],
          ],
        },
      },
    ],
  }),
  course({
    path: "/aws-data-engineering-course-mumbai",
    title: "AWS Data Engineering Course in Mumbai | Glue & Redshift",
    description:
      "Glue, Redshift, S3 data lakes, Kinesis, EMR, Spark and Athena in a weekend classroom at Data Engineering Institute, Thane West.",
    h1: "AWS Data Engineering & Glue Course in Mumbai",
    leadTopic: "the AWS Data Engineering and Glue course",
    track: "AWS Data Engineering",
    answer:
      "The AWS data engineering course in Mumbai is taught as a weekend classroom at the Thane West campus. Labs use Glue, Redshift, S3 data lakes, Kinesis, EMR, Spark and Athena. The aim is a lake and a warehouse you can reload, not a diagram of icons. It is part of the six-month programme and the IIT Patna Vishlesan iHub certificate.",
    intro: [
      "S3 is the lake. Glue catalogues and transforms. Redshift is where the curated facts are queried. Kinesis is the stream when the source will not wait for a nightly file. EMR and Spark are the cluster path. Athena is the ad-hoc SQL you use to inspect the lake without loading it first.",
    ],
    sections: [
      {
        h2: "AWS lab path",
        paragraphs: [
          "You will catalogue a bucket, write a Glue transform, load or query a Redshift table, and inspect the same objects with Athena. Streaming with Kinesis is included so a file-only habit is not the only pattern you know.",
        ],
        table: {
          caption: "AWS data engineering tools in the Thane West weekend labs",
          headers: ["Service", "Job in the lab", "Evidence of practice"],
          rows: [
            ["S3", "Data lake storage", "Raw and curated prefixes"],
            ["Glue", "Catalogue and transform", "A crawler and a job"],
            ["Redshift", "Warehouse queries", "A load you can repeat"],
            ["Kinesis", "Streaming ingest", "A stream with a consumer"],
            ["EMR and Spark", "Cluster processing", "A Spark job on the lake"],
            ["Athena", "SQL on files", "A query without a prior load"],
          ],
        },
      },
    ],
  }),
  course({
    path: "/databricks-snowflake-course-mumbai",
    title: "Databricks, PySpark & Snowflake Course in Mumbai | DEI",
    description:
      "Delta Lake, Unity Catalog, medallion layouts, Snowflake, dbt and Kafka streaming in the Thane West weekend classroom.",
    h1: "Databricks, PySpark & Snowflake Training in Mumbai",
    leadTopic: "the Databricks, PySpark and Snowflake course",
    track: "Databricks, PySpark & Snowflake",
    answer:
      "Databricks, PySpark and Snowflake training at Data Engineering Institute is a weekend onsite class in Thane West. You practise Delta Lake, Unity Catalog, medallion layouts, Snowflake, dbt and Kafka streaming. Delivery semantics are discussed as how a stream behaves when a job retries. The class belongs to the six-month programme with the IIT Patna Vishlesan iHub certificate.",
    intro: [
      "The medallion layout is the spine: bronze for what arrived, silver for what you cleaned, gold for what a consumer can trust. Unity Catalog is how those tables are named and permitted. Snowflake is the warehouse many of the same batches also query. dbt is how the transform stays in versioned SQL. Kafka is the stream, taught with explicit delivery semantics rather than a slogan.",
    ],
    sections: [
      {
        h2: "Lakehouse and warehouse labs",
        paragraphs: [
          "A lab that only creates a notebook is unfinished. The useful version names the table in Unity Catalog, tests a dbt model, and shows what the Kafka consumer does when the same event is read twice.",
        ],
        table: {
          caption: "Databricks, Snowflake and streaming scope for the Mumbai classroom",
          headers: ["Topic", "Practice", "What good looks like"],
          rows: [
            ["Delta Lake", "Stored tables", "A table you can time-travel in class"],
            ["Unity Catalog", "Names and access", "A table a teammate can find"],
            ["Medallion", "Bronze, silver, gold", "A layer you can defend"],
            ["Snowflake", "Warehouse SQL", "A model outside the notebook"],
            ["dbt", "Versioned transforms", "A test that fails on bad data"],
            ["Kafka", "Streaming and delivery semantics", "A retry you can explain"],
          ],
        },
      },
    ],
  }),
  course({
    path: "/agentic-ai-course-mumbai",
    title: "Agentic AI Course in Mumbai | LangGraph & MCP Training",
    description:
      "LangGraph, MCP, enterprise RAG, vector databases, evaluation and guardrails, taught onsite in Thane West on weekends.",
    h1: "Agentic AI & LLM Engineering Course in Mumbai",
    leadTopic: "the Agentic AI and LLM Engineering course",
    track: "Agentic AI",
    answer:
      "The agentic AI course is the weekend classroom in Thane West for LangGraph orchestration, the Model Context Protocol, enterprise retrieval, vector databases, evaluation and guardrails. It is the later movement of the six-month data engineering programme, taught onsite rather than as a pile of recordings. Completing the programme earns the IIT Patna Vishlesan iHub certificate.",
    intro: [
      "An agent that can call a tool is only useful when the data underneath it is governed. This class assumes the pipeline work and spends its labs on graphs of steps, retrieval over a corpus you control, and checks that stop a tool call when the answer is unsupported.",
    ],
    sections: [
      {
        h2: "What the agentic labs cover",
        paragraphs: [
          "LangGraph is how a multi-step agent is drawn so a human can see the branches. MCP is how a tool is exposed. Retrieval uses a vector store over documents you are allowed to hold. Evaluation is a set of questions with known answers. Guardrails are the checks before a tool runs or a reply is shown.",
        ],
        table: {
          caption: "Agentic AI and LLM engineering labs in the Thane West classroom",
          headers: ["Topic", "In the lab", "You should be able to"],
          rows: [
            ["LangGraph", "Multi-agent steps", "Explain a branch in the graph"],
            ["MCP", "Tool access", "Expose one tool on purpose"],
            ["Enterprise RAG", "Retrieval over your corpus", "Show which passage was used"],
            ["Vector databases", "Embeddings and search", "Compare a hit with the source"],
            ["Evaluation", "Known questions", "Score a reply against the source"],
            ["Guardrails", "Limits on tools and replies", "Block an unsupported action"],
          ],
        },
      },
    ],
  }),
  {
    kind: "locality",
    path: "/data-engineering-course-thane",
    title: "Data Engineering Course in Thane West | Weekend Batches",
    description:
      "Weekend data engineering classroom at Awfis Kalpataru Prime, Wagle Estate, for Thane station and Eastern Express Highway commuters.",
    h1: "Data Engineering Course in Thane West (Classroom)",
    leadTopic: "the Thane West Data Engineering course",
    track: "Cloud Data Engineering & Agentic AI",
    showAlumni: true,
    showCohort: true,
    answer:
      "The Thane West data engineering course is a six-month weekend classroom at Awfis, Kalpataru Prime, in Wagle Industrial Estate. It is built for people who can reach Thane station or the Eastern Express Highway without a second campus detour. Training covers cloud pipelines, warehousing and agentic AI, and ends with the IIT Patna Vishlesan iHub certificate.",
    intro: [
      "If you live or work in Thane, the useful question is the last mile inside Wagle Estate, not a promise of a classroom in every neighbourhood. The batch is onsite, on weekends, at the Awfis floor.",
      `${PLACEMENT}. ${DISCLAIMER}`,
    ],
    sections: [
      {
        h2: "Finding Awfis inside Kalpataru Prime",
        paragraphs: [
          "Step out on the Wagle Estate side of Thane and ask for Kalpataru Prime, the commercial block that holds the Awfis floor used by Data Engineering Institute. The classroom is on the second floor, so the first useful landmark is the Awfis reception rather than a shop on the service road.",
          "Save the full address before the first visit: 2nd Floor, Awfis, Kalpataru Prime, Nehru Nagar, Wagle Industrial Estate, Thane West, Thane 400604. A pin that only says Thane will drop you on the wrong side of a large estate.",
        ],
      },
      {
        h2: "Thane station and the Eastern Express Highway",
        paragraphs: [
          "Thane station is the Central Railway stop most residents will name when they give directions. From the station side of the suburb, auto-rickshaws and city buses run toward Wagle Industrial Estate. Confirm the driver knows Kalpataru Prime before you start, because the industrial estate has several gates.",
          "The Eastern Express Highway is the other reliable approach. Traffic can leave the highway along the Wagle Estate stretch and enter the industrial area without a creek crossing. If your Saturday drive starts on that highway, keep the Awfis floor in the same note as the building name.",
        ],
      },
      {
        h2: "Ghodbunder Road, Mulund and local hiring",
        paragraphs: [
          "Ghodbunder Road feeds the western neighbourhoods of Thane into this same estate. People coming from that road should treat the first visit as a timed rehearsal. Leave at the hour you would leave for class, and write down where the traffic actually sat.",
          "Mulund is one Central Railway stop south of Thane, which is why many Mulund professionals look at this campus before they look further into the island city. Judge the Saturday return yourself. This page does not print a minute count.",
          "Hiring talk around Wagle Estate, Ghodbunder Road and Mulund usually comes from people already in operations, support, testing or reporting who want pipeline work. No vacancy total is claimed here. The classroom is simply local to those corridors, and the projects are warehouses, batches and streams.",
        ],
        table: {
          caption: "Approaches to the Wagle Estate classroom",
          headers: ["Start", "Usual way", "Check before you enrol"],
          rows: [
            ["Thane station", "Rickshaw or bus to Wagle Estate", "Driver knows Kalpataru Prime"],
            ["Eastern Express Highway", "Exit into the industrial estate", "Floor number is saved"],
            ["Ghodbunder Road", "Road into Wagle Estate", "You timed a Saturday rehearsal"],
            ["Mulund", "One stop to Thane, then the estate", "The return still fits your week"],
          ],
        },
      },
    ],
    faqs: [
      {
        q: "What are the batch timings for Thane?",
        a: "The Thane West batch is a weekend classroom. Centre doors follow Monday to Friday 10:30-19:30 and Saturday 10:30-17:30, with Sunday closed. Ask which Saturday sitting is open when you book, because this page does not invent a period-by-period grid.",
      },
      {
        q: "Can I attend on weekdays if I live in Thane?",
        a: "Weekday hours are for a visit or a call. The teaching batch advertised here is the weekend one, so a Thane resident with a weekday desk does not have to skip work to sit in class.",
      },
      {
        q: "What should I know before I join?",
        a: "School-leaving 10+2 and comfort with a computer are the published baseline. If a lab needs Python or SQL and you are rusty, the faculty starts from that rust. You do not need an existing pipeline job in Wagle Estate.",
      },
      {
        q: "Does the Thane batch include the IIT Patna certificate?",
        a: "Yes. People who complete the six-month programme receive the IIT Patna Vishlesan iHub certificate. It is the programme credential, tied to finishing the classroom work, not to the suburb you commute from.",
      },
      {
        q: "How do I reach Kalpataru Prime from Thane station?",
        a: "Use a rickshaw or bus toward Wagle Industrial Estate and name Kalpataru Prime and the Awfis second floor. If you are on the Eastern Express Highway, leave at the Wagle Estate stretch. Rehearse once at class hour before you rely on it.",
      },
      {
        q: "What is the placement path after the Thane batch?",
        a: `Support is ${PLACEMENT}. ${DISCLAIMER} The Thane desk then works from your projects and mocks into the five interview processes. Sister-brand alumni on this page hold Cloud, DevOps and SRE roles, and they are labelled that way.`,
      },
    ],
  },
  {
    kind: "locality",
    path: "/data-engineering-course-mumbai",
    title: "Data Engineering Course in Mumbai | IIT Patna Certified",
    description:
      "Weekend onsite data engineering in Thane West for Central and Western line commuters, including Powai, BKC and Andheri.",
    h1: "Data Engineering Course in Mumbai for Working Professionals",
    leadTopic: "the Mumbai Data Engineering course for working professionals",
    track: "Cloud Data Engineering & Agentic AI",
    showAlumni: true,
    showCohort: true,
    answer:
      "This Mumbai page is for working professionals who will commute to the Thane West classroom on weekends, including people from the Central line, the Western line, Powai, BKC and Andheri. The programme is six months of onsite data engineering and agentic AI, taught in a room rather than as a recording. The credential is the IIT Patna Vishlesan iHub certificate.",
    intro: [
      "Mumbai learners use one classroom, in Thane West, on weekends. The page exists so a Central line passenger, a Western line passenger, and someone leaving Powai, BKC or Andheri can plan different trips instead of sharing a vague map.",
      `Interview support is ${PLACEMENT}. ${DISCLAIMER}`,
    ],
    sections: [
      {
        h2: "Central line and Western line on a Saturday",
        paragraphs: [
          "A Central line passenger who works in the island city can stay on the train until Thane and treat Wagle Estate as the last mile, instead of hunting a classroom that claims a door in every ward.",
          "Western line commuters usually choose between changing onto the Central line at Dadar or leaving the railway and joining the Eastern Express Highway by road. Those are different Saturday mornings. Put only one of them in your plan, then ride it.",
        ],
      },
      {
        h2: "Powai, BKC and Andheri are different trips",
        paragraphs: [
          "Powai professionals already know the JVLR and the Saki Vihar side of the eastern suburbs. Reaching Wagle Estate from Powai is a road journey toward Thane, not a walk across a campus. Test it once before a batch calendar matters to you.",
          "BKC adds a tighter constraint. People who finish the week inside that complex are rarely free on a weekday evening, so the relevant batch is the weekend one. A recording does not let someone watch you repair a broken join.",
          "Andheri is the Western line hub in this conversation. From Andheri station the realistic weekend options are a change of line or a road connection east. Ride the one you would actually use, on a Saturday, and decide with that evidence.",
        ],
      },
      {
        h2: "A mentor in the room, and the work Mumbai teams interview",
        paragraphs: [
          "A recorded class asks you to pause when a pipeline fails. In this room a mentor can see the notebook, the cluster and the error in the same minute. That trade is a poor one if you only wanted midnight videos.",
          "Teams in the city hire for warehouse reliability, batch pipelines, streaming ingestion and the plain work of making a table trustworthy. This page will not decorate that with a vacancy statistic. If you are in support, QA, reporting or application development, say so on the demo and ask which project in the six-month outline sits closest to the gap.",
          `The credential on the full programme is the ${CREDENTIAL}. Vendor badges are a later, separate choice. They are not printed here as if the institute issued them. Verified affiliations are ${AFFILIATIONS}.`,
        ],
        table: {
          caption: "Weekend trips Mumbai professionals actually compare",
          headers: ["You start", "Saturday choice", "Decide with"],
          rows: [
            ["Central line", "Stay on the train to Thane", "The Wagle Estate last mile"],
            ["Western line", "Change at Dadar, or use the highway", "One rehearsal ride"],
            ["Powai", "Road toward Thane", "A timed JVLR morning"],
            ["BKC", "Weekend batch, not a weekday evening", "Whether the room beats a recording"],
            ["Andheri", "Line change or road east", "The option you would repeat"],
          ],
        },
      },
    ],
    faqs: [
      {
        q: "When does the Mumbai weekend batch sit?",
        a: "Teaching is on weekends at the Thane West campus. Office hours for a call are Monday to Friday 10:30-19:30 and Saturday 10:30-17:30. Sunday is closed. The precise class block is confirmed on the demo, not guessed from a poster.",
      },
      {
        q: "I work weekdays in Mumbai. Is the batch still realistic?",
        a: "That is why the batch is on the weekend. A weekday job in BKC, Andheri or the island city can stay where it is. You give up a Saturday, not a shift.",
      },
      {
        q: "Do I need a computer science degree?",
        a: "No degree in computing is listed as a gate. The published baseline is 10+2 and comfort with a computer. Rusty SQL or Python is taught where the lab needs it.",
      },
      {
        q: "Is the IIT Patna Vishlesan iHub certificate part of this Mumbai page?",
        a: "It is the certificate for completing the six-month programme. Commuting from Mumbai does not add or remove it. The award follows the classroom work, the projects and the capstone.",
      },
      {
        q: "Which train should a Mumbai professional assume?",
        a: "Central line riders can stay aboard until Thane. Western line riders should choose a Dadar change or a road to the Eastern Express Highway and then prove it once. Powai is a road trip. Andheri should not assume a single magic local.",
      },
      {
        q: "What happens in placement for working professionals?",
        a: `You are offered ${PLACEMENT}. ${DISCLAIMER} Stories lower on the page are sister-brand Cloud, DevOps and SRE outcomes. They are not labelled as data engineering placements from this campus.`,
      },
    ],
  },
  {
    kind: "locality",
    path: "/data-engineering-course-navi-mumbai",
    title: "Data Engineering Course in Navi Mumbai | Classroom Training",
    description:
      "Plan the weekend trip from Vashi, Airoli, Ghansoli and Belapur to the Thane West data engineering classroom.",
    h1: "Data Engineering Course in Navi Mumbai",
    leadTopic: "the Navi Mumbai Data Engineering course",
    track: "Cloud Data Engineering & Agentic AI",
    showAlumni: true,
    showCohort: true,
    answer:
      "Navi Mumbai learners use this page to plan a weekend trip to the Thane West classroom, not to a separate local branch. The usual approaches are Thane-Belapur Road and the Trans-Harbour line from Vashi, Airoli, Ghansoli and Belapur. The six-month onsite programme covers cloud data engineering and agentic AI and awards the IIT Patna Vishlesan iHub certificate.",
    intro: [
      "Read this as a corridor guide. The institute does not run a second classroom in Navi Mumbai. You are deciding whether the ride to Wagle Estate is one you will repeat on Saturdays.",
      `The support line is ${PLACEMENT}. ${DISCLAIMER}`,
    ],
    sections: [
      {
        h2: "No second classroom on the harbour side",
        paragraphs: [
          "There is no Data Engineering Institute room in Vashi, Airoli, Ghansoli or Belapur. The batch meets in Thane West. This page exists so harbour-side professionals can judge that trip without a brochure inventing a local branch.",
        ],
      },
      {
        h2: "Thane-Belapur Road and the business parks",
        paragraphs: [
          "Thane-Belapur Road is the spine of the judgement. It runs from the Navi Mumbai business parks up toward Thane, past industrial blocks many of these learners already use on weekdays.",
          "Mindspace Airoli holds a dense set of technology and shared-service offices. Someone who already reaches Mindspace five days a week should ask whether a Saturday continuation toward Wagle Estate is tolerable, not whether a duplicate institute will open inside Airoli.",
          "Millennium Business Park is the other Airoli landmark people name on calls. The demo is more useful if you say which gate you use, because a Saturday rickshaw does not behave like a weekday office shuttle.",
        ],
      },
      {
        h2: "Trans-Harbour line from Vashi, Airoli, Ghansoli and Belapur",
        paragraphs: [
          "Vashi passengers on the Trans-Harbour line can ride toward Thane and then cover the Wagle Estate last mile. Airoli station shares that railway logic and still has its own walk to the road.",
          "The Ghansoli industrial belt means many potential learners already understand shift timing. Count the door-to-door once, including the wait for a return rickshaw, and bring the number you measured.",
          "Belapur is further along the harbour network. From Belapur CBD the Thane-Belapur Road is often the clearer Saturday plan than a chain of line changes, but that remains a hypothesis until you ride it. The syllabus at the end of the ride is still the six-month onsite programme. A business park nearby does not create a different certificate or a different project list.",
        ],
        table: {
          caption: "Navi Mumbai origins and the question to settle before a batch",
          headers: ["Origin", "Road or rail", "Ask yourself"],
          rows: [
            ["Vashi", "Trans-Harbour toward Thane", "Is the last mile repeatable"],
            ["Airoli", "Mindspace side, then the road north", "Will Saturday feel like a sixth commute"],
            ["Millennium Business Park", "Name the gate you already use", "Does a Saturday rickshaw match the shuttle"],
            ["Ghansoli", "Trans-Harbour or the industrial road", "Did you time the return"],
            ["Belapur", "Thane-Belapur Road is the usual plan", "Have you ridden it on a Saturday"],
          ],
        },
      },
    ],
    faqs: [
      {
        q: "Do you run a Navi Mumbai branch?",
        a: "No. Vashi, Airoli, Ghansoli and Belapur do not have a Data Engineering Institute classroom. The weekend batch is in Thane West at Awfis, Kalpataru Prime.",
      },
      {
        q: "What time would a harbour-side learner need to leave?",
        a: "Leave-by times are not printed, because they depend on your gate and the Saturday traffic you personally hit. Centre hours are Monday to Friday 10:30-19:30 and Saturday 10:30-17:30, Sunday closed. Book a demo and match an open weekend sitting to a trip you have timed.",
      },
      {
        q: "Is the weekend pattern the one Navi Mumbai students use?",
        a: "Yes. The advertised teaching pattern is the weekend classroom, chosen so a weekday at Mindspace or Millennium Business Park can continue. Evening office hours are for calls, not a hidden weekday degree.",
      },
      {
        q: "What background do I need from a Navi Mumbai job?",
        a: "Your current desk can be support, testing, reporting or software. The enrolment baseline is still 10+2 and comfort with a computer. Pipeline experience is the point of the programme, not the ticket in.",
      },
      {
        q: "Is the certificate different if I travel from Navi Mumbai?",
        a: "No. Completion of the six-month programme is what earns the IIT Patna Vishlesan iHub certificate. The Trans-Harbour ride does not change the credential, the project count or the capstone.",
      },
      {
        q: "How should I think about interviews after the commute?",
        a: `The process is ${PLACEMENT}. ${DISCLAIMER} Video stories on this page come from the sister brand and keep their Cloud, DevOps and SRE titles. They are not Navi Mumbai data engineering placements.`,
      },
    ],
  },
  {
    kind: "guide",
    path: "/blog/data-science-vs-data-engineering",
    title: "Data Science vs Data Engineering (2026 Career Guide)",
    description:
      "A 2026 comparison of data science and data engineering skills, tools and roles, with a next step only into the data engineering programme.",
    h1: "Data Science vs Data Engineering: Skills, Roles & Career Path",
    leadTopic: "the Data Engineering programme after reading the career guide",
    track: "Cloud Data Engineering & Agentic AI",
    showAlumni: false,
    showCohort: false,
    answer:
      "Data engineering builds and runs the pipelines, warehouses and quality checks that make data usable. Data science studies that data to answer questions and build models. This guide compares skills, tools and day-to-day work for someone choosing a path in 2026. Data Engineering Institute teaches the data engineering path, and the call to action below leads only to that programme.",
    intro: [
      "Last updated: December 2026 is the review date for this guide. Use it to choose a kind of work, then use the button if the engineering column is the one you want. This institute does not enrol you into an analyst or modelling seat from this article.",
    ],
    sections: [
      {
        h2: "Skills and tools side by side",
        paragraphs: [
          "Engineering work is judged by whether yesterday's table arrives again today, with tests and a person on call. Science work is judged by whether an analysis or a model changes a decision. Both use Python. They do not spend the week on the same artefact.",
          "If the column you want is the engineering one, the six-month weekend classroom in Thane West is the programme this site actually teaches, including the later agentic labs that sit on governed tables.",
        ],
        table: {
          caption: "Skills, tools and outputs compared for a 2026 career choice",
          headers: ["", "Data engineering work", "Data science work"],
          rows: [
            ["Daily output", "Pipelines, modelled tables, checks", "Analyses, models, explanations"],
            ["Core skills", "SQL, Python, modelling, orchestration", "Statistics, experiments, feature thinking"],
            ["Typical tools", "Spark, warehouses, workflow schedulers", "Notebooks, experiment tracking, dashboards"],
            ["People you serve", "Analytics, platform and operations teams", "Product, research and decision makers"],
            ["Next step on this site", "The six-month classroom programme", "Not offered from this article"],
          ],
        },
      },
      {
        h2: "A practical way to choose",
        paragraphs: [
          "Look at the last ticket you enjoyed. If it was a broken load, a late file or a table nobody trusted, you are already near engineering. If it was a question, a chart or a model score, you are nearer the other column. The institute will talk to you about the first of those, and the syllabus link goes to the flagship programme only.",
        ],
      },
    ],
    faqs: [
      {
        q: "Which path does Data Engineering Institute teach?",
        a: "The six-month weekend classroom in cloud data engineering and agentic AI. This article is a comparison. The only enrolment link is that programme.",
      },
      {
        q: "Can I switch from reporting work into pipelines?",
        a: "Many classroom learners already write queries or reports and want to own the table those reports read. The prerequisites are still 10+2 and comfort with a computer, with SQL and Python taught where the labs need them.",
      },
      {
        q: "Does the guide's date matter?",
        a: "Yes. This page was last updated in December 2026 so the comparison matches the tools in the current Thane West outline, including warehouses, orchestration and the later agentic labs.",
      },
      {
        q: "Where do I go next if I choose engineering?",
        a: "Open the Cloud Data Engineering and Agentic AI programme, or book a demo on WhatsApp at +91 99870 58393. Do not look for a second product on this page.",
      },
    ],
    cta: { href: "/data-engineering-agentic-ai", label: "View the Data Engineering and Agentic AI programme" },
  },
  {
    kind: "trust",
    path: "/mentors",
    title: "Data Engineering & AI Mentors | Data Engineering Institute",
    description:
      "Industry mentors from the sister brand DevOps Institute, including data-platform and AI practitioners, listed with their real roles.",
    h1: "Industry Mentors & Data Engineering Faculty",
    leadTopic: "meeting the Data Engineering Institute mentors",
    track: "Cloud Data Engineering & Agentic AI",
    showAlumni: false,
    showCohort: false,
    intro: [
      "These mentors are the verified faculty published by DevOps Institute, the sister brand. Names, titles and LinkedIn profiles are unchanged. Amit Mishra, a delivery solution architect at Databricks with data-platform work, and Mehar Nafis, an AI/ML solution architect, are marked because their published work sits nearest this programme. Everyone else is shown with the Cloud, DevOps or SRE role they actually hold. None of these cards is a data engineering placement.",
    ],
    sections: [
      {
        h2: "How to read a mentor card",
        paragraphs: [
          "A card lists the job title and employer from the public profile, then the skills that profile names. Where the profile states years, they are shown. Mehar Nafis has no year figure on the profile, so none is added here. Employer names are text, not endorsements.",
        ],
      },
    ],
    faqs: [
      {
        q: "Are these mentors Data Engineering Institute alumni?",
        a: "No. They are industry mentors associated with the sister brand DevOps Institute. Their roles are the ones on their profiles.",
      },
      {
        q: "Who is closest to data platforms and AI?",
        a: "Amit Mishra's published role is delivery solution architect at Databricks, covering data platforms and cloud migration. Mehar Nafis is a solution architect for AI/ML. Both still carry their real titles.",
      },
      {
        q: "Can I meet a mentor before I enrol?",
        a: "Book a free demo and ask which mentor is with the weekend batch you would join. The phone is +91 99870 58393.",
      },
    ],
  },
  {
    kind: "trust",
    path: "/placements",
    title: "Placement Support & Interview Process | DEI Mumbai",
    description:
      "How the five Tier-1 interview process works, the attendance conditions, and labelled alumni stories from DevOps Institute.",
    h1: "Career Support & Tier-1 Interview Process",
    leadTopic: "placement support and the Tier-1 interview process",
    track: "Cloud Data Engineering & Agentic AI",
    showAlumni: true,
    showCohort: true,
    intro: [
      `The published career support is ${PLACEMENT}. ${DISCLAIMER}`,
      "The videos and story cards further down are verified outcomes from the sister brand. Read the role on each card. They are Cloud, DevOps, SRE and related titles, not data engineering outcomes from this institute.",
    ],
    sections: [
      {
        h2: "Five steps in the interview process",
        paragraphs: [
          "The process is a sequence, not a slogan. You can see which step you are in, and the conditions in the disclaimer sit in front of the interview count.",
        ],
        steps: [
          "Complete the attendance bar, the capstone projects and mock interview clearance.",
          "Review the project portfolio and resume with the career team.",
          "Sit the mocks until the clearance bar for your batch is met.",
          "Take the five Tier-1 interview processes the desk arranges.",
          "Use the dedicated support around those interviews for feedback and scheduling.",
        ],
      },
    ],
    faqs: [
      {
        q: "When do the five interviews start?",
        a: `After the conditions in the disclaimer. ${DISCLAIMER}`,
      },
      {
        q: "Are the alumni videos from data engineering batches?",
        a: "No. They are sister-brand stories. Each card keeps the person's Cloud, DevOps or SRE role and says so in the sister-brand label.",
      },
      {
        q: "Where are this institute's own cohort results?",
        a: "Under Upcoming / Inaugural Cohort Outcomes. That list stays empty until verified rows exist.",
      },
    ],
  },
  {
    kind: "trust",
    path: "/about",
    title: "About Data Engineering Institute | IVYTECH INSTITUTE LLP",
    description:
      "Data Engineering Institute is operated by IVYTECH INSTITUTE LLP, the parent organisation of DevOps Institute Mumbai, in Thane West.",
    h1: "About Data Engineering Institute (IVYTECH INSTITUTE LLP)",
    leadTopic: "Data Engineering Institute",
    track: "Cloud Data Engineering & Agentic AI",
    showAlumni: false,
    showCohort: false,
    intro: [
      "Operated by IVYTECH INSTITUTE LLP, the parent organisation of DevOps Institute Mumbai. Data Engineering Institute teaches from the Thane West campus at Awfis, Kalpataru Prime. The sister brand, DevOps Institute, teaches Cloud and DevOps from its own pages on devopsinstitute.co.in.",
      `Verified affiliations we name are ${AFFILIATIONS}. The programme credential is the ${CREDENTIAL}.`,
    ],
    sections: [
      {
        h2: "Campus and parent organisation",
        paragraphs: [
          `${ADDRESS}. Phone ${PHONE_DISPLAY}. The same parent organisation operates DevOps Institute Mumbai, which is why the classroom photographs and the mentor list are shared and labelled.`,
          "Use the sister-brand site when you want the Cloud and DevOps programmes. Use this site for the data engineering and agentic AI classroom.",
        ],
      },
    ],
    faqs: [
      {
        q: "Who operates Data Engineering Institute?",
        a: "IVYTECH INSTITUTE LLP, the parent organisation of DevOps Institute Mumbai.",
      },
      {
        q: "Where is the campus?",
        a: `${ADDRESS}. The listing phone is ${PHONE_DISPLAY}.`,
      },
      {
        q: "Which affiliations can you name?",
        a: `${AFFILIATIONS}. The classroom programme awards the ${CREDENTIAL}.`,
      },
    ],
  },
  {
    kind: "trust",
    path: "/contact",
    title: "Contact Data Engineering Institute | Thane West Campus",
    description:
      "Call, WhatsApp or book a free demo at the Awfis Kalpataru Prime campus in Wagle Industrial Estate, Thane West 400604.",
    h1: "Contact Our Thane West Campus & Book a Free Demo",
    leadTopic: "a free demo at the Thane West campus",
    track: "Cloud Data Engineering & Agentic AI",
    showAlumni: false,
    showCohort: false,
    intro: [
      `Visit or call the campus at ${ADDRESS}. The only phone on this site is ${PHONE_DISPLAY}. WhatsApp uses the same number. Hours are Monday to Friday 10:30-19:30, Saturday 10:30-17:30, and Sunday is closed.`,
      "The map at the end of this page is the Google listing for cid 11449670655661196516. The rating shown beside it is 4.8 from 22 Google reviews.",
    ],
    sections: [
      {
        h2: "What to send on the demo",
        paragraphs: [
          "Use Apply Now, Book Free Demo or Download Syllabus. Each opens a short form for your name, current role and track, then WhatsApp with the page you started from. A syllabus file is not attached here, because the current outline is the one a counsellor sends for the open batch.",
        ],
      },
    ],
    faqs: [
      {
        q: "Which number should I call?",
        a: `Only ${PHONE_DISPLAY}. That is the listing number for Data Engineering Institute.`,
      },
      {
        q: "Can I book a demo on WhatsApp?",
        a: "Yes. Book Free Demo asks for your name, current role and track, then opens WhatsApp to 919987058393 with this page in the message.",
      },
      {
        q: "Where do I see the campus on a map?",
        a: "The map lower on this page embeds the Google listing. You can also open the listing directly from the rating link.",
      },
    ],
  },
];

const notFound = {
  kind: "trust",
  path: "/404",
  title: "Page not found | Data Engineering Institute",
  description: "This address is not a page on Data Engineering Institute. Use the links below or call the Thane West campus.",
  h1: "Page not found",
  leadTopic: "finding the right Data Engineering Institute page",
  track: "Cloud Data Engineering & Agentic AI",
  robots: "noindex, follow",
  showAlumni: false,
  showCohort: false,
  mentors: false,
  intro: [
    "This address is not on Data Engineering Institute. The home page is unchanged, and the classroom pages are linked below. Call +91 99870 58393 if you were given a different link.",
  ],
  sections: [],
  faqs: [],
};

module.exports = { pages, notFound };
