/**
 * Describe this function...
 * @param {IClientAPI} clientAPI
 */
export default function selectiondata(clientAPI) {
    var odata = [
        {
            "Title": "200262",
            "Subhead": "0010",
            "Description": "TLT-6800024309",
            "DescriptionOT": "",
            "Tag": "27.01.2023",
            "Footnote": "PMP Vignetteuse annuel",
            "Substatus": "L1000B-L741-CVBLOC1-AEAUDPN",
            "Status": "TECH01",
            "PStatus": "Fait",
            "TypeOT": "ZM04"
        },
        {
            "Title": "200262",
            "Subhead": "0020",
            "Description": "TLT-6800024309-2",
            "Tag": "27.01.2023",
            "Footnote": "PMP Vignetteuse annuel",
            "Substatus": "L1000B-L741-CVBLOC1-AEAUDPN",
            "Status": "TECH01",
            "PStatus": "Fait",
            "TypeOT": "ZM04"
        },
        {
            "Title": "200281",
            "Subhead": "0010",
            "Description": "TLT-6800024309",
            "Tag": "03.02.2023",
            "Footnote": "INTERVENTION REQUEST",
            "Substatus": "L1000B-L741-CVBLOC1-AEAUDPN",
            "Status": "TECH02",
            "PStatus": "Fait",
            "TypeOT": "ZM04"
        },
        {
            "Title": "200281",
            "Subhead": "0020",
            "Description": "TLT-6800024309-2",
            "Tag": "03.02.2023",
            "Footnote": "INTERVENTION REQUEST",
            "Substatus": "L1000B-L741-CVBLOC1-AEAUDPN",
            "Status": "TECH02",
            "PStatus": "Fait",
            "TypeOT": "ZM04"
        },
        {
            "Title": "200281",
            "Subhead": "0030",
            "Description": "TEST ZMOP",
            "Tag": "03.02.2023",
            "Footnote": "TEST ZMOP",
            "Substatus": "L1000B-L741-CVBLOC1-AEAUDPN",
            "Status": "TECH02",
            "PStatus": "Fait",
            "TypeOT": "ZM04"
        },
        {
            "Title": "200281",
            "Subhead": "0040",
            "Description": "TEST ZMOP",
            "Tag": "03.02.2023",
            "Footnote": "TEST ZMOP",
            "Substatus": "L1000B-L741-CVBLOC1-AEAUDPN",
            "Status": "TECH02",
            "PStatus": "Pas Fait",
            "TypeOT": "ZM04"
        },
        {
            "Title": "200281",
            "Subhead": "0050",
            "Description": "TEST ZMOP",
            "Tag": "03.02.2023",
            "Footnote": "TEST ZMOP",
            "Substatus": "L1000B-L741-CVBLOC1-AEAUDPN",
            "Status": "TECH02",
            "PStatus": "Pas Fait",
            "TypeOT": "ZM04"
        },
        {
            "Title": "200281",
            "Subhead": "0060",
            "Description": "TEST ZMOP",
            "Tag": "03.02.2023",
            "Footnote": "TEST ZMOP",
            "Substatus": "L1000B-L741-CVBLOC1-AEAUDPN",
            "Status": "TECH02",
            "PStatus": "Pas Fait",
            "TypeOT": "ZM04"
        },
        {
            "Title": "200280",
            "Subhead": "0010",
            "Description": "OP 1",
            "Tag": "01.02.2023",
            "Footnote": "FL",
            "Substatus": "L1000B-L741-CVBLOC1-AEAUDPN",
            "Status": "TECH01",
            "PStatus": "Pas Fait",
            "TypeOT": "ZM04"
        },
        {
            "Title": "200280",
            "Subhead": "0020",
            "Description": "OP 2",
            "Tag": "01.02.2023",
            "Footnote": "FL",
            "Substatus": "L1000B-L741-CVBLOC1-AEAUDPN",
            "Status": "TECH01",
            "PStatus": "Pas Fait",
            "TypeOT": "ZM04"
        },
        {
            "Title": "200280",
            "Subhead": "0030",
            "Description": "OP 3",
            "Tag": "01.02.2023",
            "Footnote": "FL",
            "Substatus": "L1000B-L741-CVBLOC1-AEAUDPN",
            "Status": "TECH01",
            "PStatus": "Pas Fait",
            "TypeOT": "ZM04"
        },
        {
            "Title": "200280",
            "Subhead": "0040",
            "Description": "OP 4",
            "Tag": "01.02.2023",
            "Footnote": "FL",
            "Substatus": "L1000B-L741-CVBLOC1-AEAUDPN",
            "Status": "TECH01",
            "PStatus": "Partiellement Fait",
            "TypeOT": "ZM04"
        },
        {
            "Title": "200280",
            "Subhead": "0050",
            "Description": "OP 5",
            "Tag": "01.02.2023",
            "Footnote": "FL",
            "Substatus": "L1000B-L741-CVBLOC1-AEAUDPN",
            "Status": "TECH01",
            "PStatus": "Partiellement Fait",
            "TypeOT": "ZM04"
        }
   ];
    return odata;
  /*  const products = [
        {
            "Title": "200262",
            "Subhead": "0010",
            "Description": "OP 1",
            "DescriptionOT": "",
            "Tag": "27.01.2023",
            "Footnote": "PMP Vignetteuse annuel",
            "Substatus": "L1000B-L741-CVBLOC1-AEAUDPN",
            "Status": "TECH01",
            "PStatus": "Fait"
        },
        {
            "Title": "200262",
            "Subhead": "0020",
            "Description": "OP 2",
            "Tag": "27.01.2023",
            "Footnote": "PMP Vignetteuse annuel",
            "Substatus": "L1000B-L741-CVBLOC1-AEAUDPN",
            "Status": "TECH01",
            "PStatus": "Fait"
        },
        {
            "Title": "200281",
            "Subhead": "0010",
            "Description": "TLT-6800024309",
            "Tag": "03.02.2023",
            "Footnote": "INTERVENTION REQUEST",
            "Substatus": "L1000B-L741-CVBLOC1-AEAUDPN",
            "Status": "TECH02",
            "PStatus": "Fait"
        },
        {
            "Title": "200281",
            "Subhead": "0020",
            "Description": "TLT-6800024309-2",
            "Tag": "03.02.2023",
            "Footnote": "INTERVENTION REQUEST",
            "Substatus": "L1000B-L741-CVBLOC1-AEAUDPN",
            "Status": "TECH02",
            "PStatus": "Fait"
        },
        {
            "Title": "200281",
            "Subhead": "0030",
            "Description": "TEST ZMOP",
            "Tag": "03.02.2023",
            "Footnote": "TEST ZMOP",
            "Substatus": "L1000B-L741-CVBLOC1-AEAUDPN",
            "Status": "TECH02",
            "PStatus": "Fait"
        },
        {
            "Title": "200281",
            "Subhead": "0040",
            "Description": "TEST ZMOP",
            "Tag": "03.02.2023",
            "Footnote": "TEST ZMOP",
            "Substatus": "L1000B-L741-CVBLOC1-AEAUDPN",
            "Status": "TECH02",
            "PStatus": "Pas Fait"
        },
        {
            "Title": "200281",
            "Subhead": "0050",
            "Description": "TEST ZMOP",
            "Tag": "03.02.2023",
            "Footnote": "TEST ZMOP",
            "Substatus": "L1000B-L741-CVBLOC1-AEAUDPN",
            "Status": "TECH02",
            "PStatus": "Pas Fait"
        },
        {
            "Title": "200281",
            "Subhead": "0060",
            "Description": "TEST ZMOP",
            "Tag": "03.02.2023",
            "Footnote": "TEST ZMOP",
            "Substatus": "L1000B-L741-CVBLOC1-AEAUDPN",
            "Status": "TECH02",
            "PStatus": "Pas Fait"
        },
        {
            "Title": "200280",
            "Subhead": "0010",
            "Description": "OP 1",
            "Tag": "01.02.2023",
            "Footnote": "FL",
            "Substatus": "L1000B-L741-CVBLOC1-AEAUDPN",
            "Status": "TECH01",
            "PStatus": "Pas Fait"
        },
        {
            "Title": "200280",
            "Subhead": "0020",
            "Description": "OP 2",
            "Tag": "01.02.2023",
            "Footnote": "FL",
            "Substatus": "L1000B-L741-CVBLOC1-AEAUDPN",
            "Status": "TECH01",
            "PStatus": "Pas Fait"
        },
        {
            "Title": "200280",
            "Subhead": "0030",
            "Description": "OP 3",
            "Tag": "01.02.2023",
            "Footnote": "FL",
            "Substatus": "L1000B-L741-CVBLOC1-AEAUDPN",
            "Status": "TECH01",
            "PStatus": "Pas Fait"
        },
        {
            "Title": "200280",
            "Subhead": "0040",
            "Description": "OP 4",
            "Tag": "01.02.2023",
            "Footnote": "FL",
            "Substatus": "L1000B-L741-CVBLOC1-AEAUDPN",
            "Status": "TECH01",
            "PStatus": "Partiellement Fait"
        },
        {
            "Title": "200280",
            "Subhead": "0050",
            "Description": "OP 5",
            "Tag": "01.02.2023",
            "Footnote": "FL",
            "Substatus": "L1000B-L741-CVBLOC1-AEAUDPN",
            "Status": "TECH01",
            "PStatus": "Partiellement Fait"
        }
      ];
      
      const groupByCategory = products.reduce((group, product) => {
        const { Title } = product;
        group[Title] = group[Title] ?? [];
        group[Title].push(product);
        return group;
      }, {});
      
      return groupByCategory;*/
      
      
}
