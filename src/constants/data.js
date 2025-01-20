export const navData = [
  {
    title: "Home",
    isHide: false,
    path: "/",
    icon: "ic:outline-home",
  },
  {
    title: "Forms",
    path: "/forms",
    icon: "mdi:form-outline",
  },
  {
    title: "Cards",

    path: "/cards",
    icon: "tdesign:card",
  },
  {
    title: "Chat",
    path: "/chat",
    icon: "material-symbols:chat-outline-rounded",
  },
  {
    title: "Tree View",
    path: "/tree-view",
    icon: "lsicon:tree-outline",
  },
  {
    title: "Table",
    path: "/table",
    icon: "bi:table",
  },
  {
    title: "Chat Bot",
    path: "/chat-bot",
    icon: "fluent:tab-desktop-bottom-24-regular",
  },
  {
    title: "Drag and Drop",
    path: "drag-drop",
    icon: "nimbus:drag",
  },
  {
    title: "Others",
    path: "/others",
    icon: "uiw:component",
  },

];

export const chatMessages = [
  {
    text: "Hi there!",
  },
  {
    isBot: true,
    text: "Hello! How can I assist you today?",
  },
  {
    text: "I'm looking for information on your services.",
  },
  {
    isBot: true,
    text: "I'd be happy to help! We offer a variety of services including web design, digital marketing, and custom software development. Which one interests you the most?",
  },
  {
    text: "I'm interested in web design. Can you tell me more?",
  },
  {
    isBot: true,
    text: "Absolutely! Our web design services focus on creating visually stunning and user-friendly websites. We provide everything from the initial design concept to the final deployment. Would you like to see some examples of our work?",
  },
  {
    text: "Yes, please!",
  },
];

export const selectionTabs = [
  { text: "Selection1", recommend: true },
  { text: "Selection2", recommend: false },
  { text: "Selection3", recommend: false },
  { text: "Selection4", recommend: true },
];

export const badgesListData = [
  {
    label: "Application Types:",
    values: [
      {
        text: "Type1",
        class: "!bg-accent-light",
      },
      {
        text: "Type2",
      },
      {
        text: "Type3",
      },
    ],
  },
  {
    label: "Horizon:",
    values: [
      {
        text: "Everyday Use",
        icon: "mingcute:calendar-line",
      },
    ],
  },
  {
    label: "Info Exposure:",
    values: [
      {
        text: "External",
        icon: "mdi:eye-outline",
      },
    ],
  },
  {
    label: "Data Sensitivity:",
    values: [
      {
        text: "High",
        icon: "ic:outline-shield",
        class: "bg-success",
      },
    ],
  },
];

export const dragAndDrop = [
  {
      "id": 1,
      "name": "Frontend",
      "options": [
          {
              "label": "React",
              "value": "React"
          },
          {
              "label": "Vue.js",
              "value": "Vue.js"
          },
          {
              "label": "Angular",
              "value": "Angular"
          },
          {
              "label": "Svelte",
              "value": "Svelte"
          }
      ]
  },
  {
      "id": 2,
      "name": "Backend",
      "options": [
          {
              "label": "Node.js",
              "value": "Node.js"
          },
          {
              "label": "Python",
              "value": "Python"
          },
          {
              "label": "Ruby (Rails)",
              "value": "Ruby (Rails)"
          },
          {
              "label": "Java",
              "value": "Java"
          },
          {
              "label": "Go",
              "value": "Go"
          }
      ]
  },
  {
      "id": 3,
      "name": "Cloud",
      "options": [
          {
              "label": "AWS",
              "value": "AWS"
          },
          {
              "label": "Microsoft Azure",
              "value": "Microsoft Azure"
          },
          {
              "label": "Google Cloud Platform (GCP)",
              "value": "Google Cloud Platform (GCP)"
          },
          {
              "label": "IBM Cloud",
              "value": "IBM Cloud"
          },
          {
              "label": "Oracle Cloud",
              "value": "Oracle Cloud"
          }
      ]
  },
  {
      "id": 4,
      "name": "AI Component",
      "options": [
          {
              "label": "OpenAI GPT",
              "value": "OpenAI GPT"
          },
          {
              "label": "Claude by Anthropic",
              "value": "Claude by Anthropic"
          },
          {
              "label": "Mistral",
              "value": "Mistral"
          },
          {
              "label": "Google PaLM",
              "value": "Google PaLM"
          },
          {
              "label": "Meta LLaMA",
              "value": "Meta LLaMA"
          },
          {
              "label": "Cohere",
              "value": "Cohere"
          }
      ]
  },
  {
      "id": 5,
      "name": "DDoS_protection",
      "options": [
          {
              "label": "AWS Shield",
              "value": "AWS Shield"
          },
          {
              "label": "Cloudflare",
              "value": "Cloudflare"
          },
          {
              "label": "Google Cloud Armor",
              "value": "Google Cloud Armor"
          },
          {
              "label": "Azure DDoS Protection",
              "value": "Azure DDoS Protection"
          }
      ]
  },
  {
      "id": 6,
      "name": "Encryption",
      "options": [
          {
              "label": "SSL/TLS",
              "value": "SSL/TLS"
          },
          {
              "label": "AES-256",
              "value": "AES-256"
          },
          {
              "label": "RSA",
              "value": "RSA"
          },
          {
              "label": "End-to-End Encryption (E2EE)",
              "value": "End-to-End Encryption (E2EE)"
          }
      ]
  },
  {
      "id": 7,
      "name": "Containerization",
      "options": [
          {
              "label": "Docker",
              "value": "Docker"
          },
          {
              "label": "Kubernetes",
              "value": "Kubernetes"
          },
          {
              "label": "AWS ECS",
              "value": "AWS ECS"
          },
          {
              "label": "Google Kubernetes Engine (GKE)",
              "value": "Google Kubernetes Engine (GKE)"
          },
          {
              "label": "Azure Kubernetes Service (AKS)",
              "value": "Azure Kubernetes Service (AKS)"
          }
      ]
  }
]