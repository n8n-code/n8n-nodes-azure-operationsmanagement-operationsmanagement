import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureOperationsmanagementOperationsmanagement implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure Operationsmanagement Operationsmanagement',
                name: 'N8nDevAzureOperationsmanagementOperationsmanagement',
                icon: { light: 'file:./azure-operationsmanagement-operationsmanagement.png', dark: 'file:./azure-operationsmanagement-operationsmanagement.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Azure Log Analytics API reference for Solution.',
                defaults: { name: 'Azure Operationsmanagement Operationsmanagement' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureOperationsmanagementOperationsmanagementApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
