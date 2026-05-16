function createChart(chartId, chartType, chartLabels, chartDataSets) {
    const chartElement = document.getElementById(chartId);

    if (chartElement) {
        new Chart(chartElement, {
            type: chartType,
            data: {
                labels: chartLabels,
                datasets: chartDataSets
            }
        });
    }
}

// Finance Charts
createChart("financeRevenueChart", "line", financeData.months, [
    {
        label: "Revenue",
        data: financeData.revenue,
        borderWidth: 3,
        tension: 0.4
    }
]);

createChart("financeExpensesChart", "bar", financeData.months, [
    {
        label: "Expenses",
        data: financeData.expenses,
        borderWidth: 1
    }
]);

createChart("financeProfitChart", "pie", ["Q1", "Q2", "Q3", "Q4"], [
    {
        label: "Quarterly Profit",
        data: financeData.quarterlyProfit
    }
]);

createChart("financeBudgetChart", "doughnut", financeData.budgetCategories, [
    {
        label: "Budget Allocation",
        data: financeData.budgetValues
    }
]);

createChart("financeComparisonChart", "radar", financeData.months, [
    {
        label: "Revenue",
        data: financeData.revenue
    },
    {
        label: "Expenses",
        data: financeData.expenses
    }
]);

// Sales Charts
createChart("salesRevenueChart", "line", salesData.months, [
    {
        label: "Sales Revenue",
        data: salesData.revenue,
        borderWidth: 3,
        tension: 0.4
    }
]);

createChart("salesProductChart", "bar", salesData.products, [
    {
        label: "Units Sold",
        data: salesData.unitsSold
    }
]);

createChart("salesRegionChart", "pie", salesData.regions, [
    {
        label: "Regional Sales",
        data: salesData.regionalSales
    }
]);

createChart("salesChannelChart", "doughnut", salesData.channels, [
    {
        label: "Channel Revenue",
        data: salesData.channelRevenue
    }
]);

createChart("salesOrdersReturnsChart", "radar", salesData.months, [
    {
        label: "Orders",
        data: salesData.orders
    },
    {
        label: "Returns",
        data: salesData.returns
    }
]);


// Customer Satisfaction Line Chart
createChart("customerSatisfactionChart", "line", customerData.months, [
    {
        label: "Satisfaction Score",
        data: customerData.satisfaction,
        borderWidth: 3,
        tension: 0.4
    }
]);

// Support Tickets Bar Chart
createChart("customerTicketsChart", "bar", customerData.ticketCategories, [
    {
        label: "Support Tickets",
        data: customerData.ticketCounts
    }
]);

// Customer Loyalty Pie Chart
createChart("customerLoyaltyChart", "pie", customerData.loyaltyTiers, [
    {
        label: "Customers",
        data: customerData.loyaltyCustomers
    }
]);

// Acquisition Channels Doughnut Chart
createChart("customerAcquisitionChart", "doughnut", customerData.acquisitionChannels, [
    {
        label: "Acquisition Share",
        data: customerData.acquisitionValues
    }
]);

// New vs Returning Customers Radar Chart
createChart("customerGrowthChart", "radar", customerData.months, [
    {
        label: "New Customers",
        data: customerData.newCustomers
    },
    {
        label: "Returning Customers",
        data: customerData.returningCustomers
    }
]);

// Production Output Line Chart
createChart("productionOutputChart", "line", productionData.months, [
    {
        label: "Units Produced",
        data: productionData.output,
        borderWidth: 3,
        tension: 0.4
    }
]);

// Machine Uptime Bar Chart
createChart("productionUptimeChart", "bar", productionData.lines, [
    {
        label: "Uptime %",
        data: productionData.uptime
    }
]);

// Defects Pie Chart
createChart("productionDefectChart", "pie", productionData.productTypes, [
    {
        label: "Defects",
        data: productionData.defects
    }
]);

// Factory Output Doughnut Chart
createChart("productionFactoryChart", "doughnut", productionData.factories, [
    {
        label: "Factory Output Share",
        data: productionData.factoryOutput
    }
]);

// Planned vs Actual Radar Chart
createChart("productionPlanActualChart", "radar", productionData.months, [
    {
        label: "Planned Production",
        data: productionData.plannedProduction
    },
    {
        label: "Actual Production",
        data: productionData.actualProduction
    }
]);


// Supply Chain Inventory Bar Chart
createChart("supplyInventoryChart", "bar", supplyChainData.products, [
    {
        label: "Inventory Units",
        data: supplyChainData.inventoryLevels
    }
]);

// Supplier Reliability Line Chart
createChart("supplySupplierChart", "line", supplyChainData.suppliers, [
    {
        label: "Reliability %",
        data: supplyChainData.supplierReliability,
        borderWidth: 3,
        tension: 0.4
    }
]);

// Shipping Delay Pie Chart
createChart("supplyDelayChart", "pie", supplyChainData.regions, [
    {
        label: "Shipping Delays",
        data: supplyChainData.shippingDelays
    }
]);

// Warehouse Capacity Doughnut Chart
createChart("supplyWarehouseChart", "doughnut", supplyChainData.warehouses, [
    {
        label: "Warehouse Capacity",
        data: supplyChainData.warehouseCapacity
    }
]);

// Inbound vs Outbound Radar Chart
createChart("supplyShipmentChart", "radar", supplyChainData.months, [
    {
        label: "Inbound Shipments",
        data: supplyChainData.inboundShipments
    },
    {
        label: "Outbound Shipments",
        data: supplyChainData.outboundShipments
    }
]);