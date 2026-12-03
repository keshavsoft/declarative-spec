import fromCollection from 'https://keshavsoft.github.io/json-transformer-funcs-one-dimension/dist/v9/min.js';

const prepareSpec = (template, data, itemTemplate = null) => {
    const baseSpec = structuredClone(template);
    const records = Array.isArray(data) ? data : (data ? [data] : []);
    const generated = itemTemplate && records.length
        ? fromCollection(records, itemTemplate)
        : [];

    return [baseSpec, ...generated];
};

export default prepareSpec;
