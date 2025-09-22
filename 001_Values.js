const apiKey = "Token";
const baseUrl = "https://jira.unternehmen.one/rest/api/2/";
const apiSubUrl = "search?jql=";
const jqlSearchProject = 'project=';
var jqlSearch;
const changeLogQuery = "&expand=changelog";
const paginationStart = "&startAt=";
const paginationResults = "&maxResults=";
const jqlSearchAll = 'project="UNTERNEHMEN Services and Tools"';
const jiraProjects = [
    { project: 'UNTERNEHMEN Services and Tools' },
    { project: 'UNTERNEHMEN Auth Board' },
    { project: 'Incident Management' }
];
