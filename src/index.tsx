import { prepareDataConnector } from "@canva/intents/data";
import { prepareContentPublisher } from "@canva/intents/content";
import dataConnector from "./intents/data_connector";
import contentPublisher from "./intents/content_publisher";

prepareDataConnector(dataConnector);
prepareContentPublisher(contentPublisher);
