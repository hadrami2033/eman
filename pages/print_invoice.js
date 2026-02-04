import {
    Page,
    Text,
    View,
    Document,
    Font,
    PDFViewer,
    PDFDownloadLink    
  } from "@react-pdf/renderer";
import { styles } from "../styles/invoiceStyle.js";
import { Table, TD, TH, TR } from "@ag-media/react-pdf-table";
import { Button, Stack } from "@mui/material";

// Enregistrement de la police arabe
Font.register({
  family: "Amiri",
  src: "/fonts/Amiri-Regular.ttf"
});
export default function Invoice2(props) {
    const { closePrint=null, tableData=[], tableData2=[], tableData3=[], paymentType, typeId, client, paidAmount, invoiceAmount, date = null } = props;

    const formatDate = (date) => {
        if(date){
          var d = new Date(date),
              month = '' + (d.getMonth() + 1),
              day = '' + d.getDate(),
              year = d.getFullYear(),
              hour = '' + d.getHours(),
              min = '' + d.getMinutes();
    
          if (month.length < 2) 
              month = '0' + month;
          if (day.length < 2) 
              day = '0' + day;
              if (hour.length < 2) 
              hour = '0' + hour;
          if (min.length < 2) 
              min = '0' + min;
      
          return [day, month, year].join('-') + "  " + [hour, min].join(':')
          ;
        }else return null
      }
    let pounds = Intl.NumberFormat( {
        style: 'currency',
        maximumSignificantDigits: 3,
        minimumFractionDigits: 2
      });
    
    let now = new Date()

    const InvoicePDF = () => (
      <Document>
        <Page 
        size="A4"
        style={styles.page}
        //size={[226, 800]} // 80mm x hauteur libre
        //size={[600, 500]} // largeur x hauteur en points
        //style={{ padding: 10, fontSize: 9 }}
        >
          <View style={styles.header}>
            <View>
              <Text style={[styles.title, styles.textBold]}>FACTURE</Text>
              <Text style={styles.textBold}>Societé 22</Text>
              <Text style={{marginTop:5}}>PRODUIT A VENDRE</Text>
              {/* <Text>MARCHANDISES & PRODUITS DE BEAUTÉ & NÉCESSITES DE CUISINE</Text> */}
              <Text style={{marginTop:5}} >NKTT le {date ? formatDate(date) : formatDate(now)}</Text>
            </View>
            <View style={styles.spaceY}>
              <Text>Nouakchott</Text>
              <Text>Tél : (+222) 22 55 40 50 / 20 10 19 18</Text>
              <Text>societe22@gmail.com</Text>
            </View>
          </View>
  
        {(typeId && typeId != 1) &&
          <View style={styles.spaceY}>
            <Text style={[styles.billTo, styles.textBold]}>Client:</Text>
            <Text>{client.name ? client.name : client}</Text>
          </View>
        }
        {(client && !client.name) &&
          <View style={styles.spaceY}>
            <Text style={[styles.billTo, styles.textBold]}>Client:</Text>
            <Text>{client}</Text>
          </View>
        }
          {/* Render the table */}
          <Table style={styles.table}>
            <TH style={[styles.tableHeader, styles.textBold]}>
              <TD style={styles.td}>Produit المنتج</TD>
              <TD style={styles.td}>Quantité الكمية</TD>
              <TD style={styles.td}>Prix unitaire سعر الوحدة</TD>
              <TD style={styles.td}>Total المجموع</TD>
            </TH>
            {tableData.map((item, index) => (
              <TR key={index}>
                <TD style={styles.td}>{item.nom}</TD>
                <TD style={styles.td}>{item.quantite}</TD>
                <TD style={styles.td}>{pounds.format(item.prixVente)} MRU</TD>
                <TD style={styles.td}>{pounds.format(item.prixTotal)} MRU</TD>
              </TR>
            ))}
            {tableData2.map((item, index) => (
              <TR key={index}>
                <TD style={styles.td}>{item.nom}</TD>
                <TD style={styles.td}>{item.quantityCommand}</TD>
                <TD style={styles.td}>{pounds.format(item.prixVente)} MRU</TD>
                <TD style={styles.td}>{pounds.format(item.prixTotal)} MRU</TD>
              </TR>
            ))}
            {tableData3.map((item, index) => (
              <TR key={index}>
                <TD style={styles.td}>{item.product ? item.product.nom : item.unit ? item.unit.nom : null}</TD>
                <TD style={styles.td}>{item.quantity}</TD>
                <TD style={styles.td}>{ item.product ? pounds.format(item.product.prixVente) : item.unit ? pounds.format(item.unit.prixVente) : null } MRU</TD>
                <TD style={styles.td}>{ item.product ? pounds.format(item.product.prixVente*item.quantity) : item.unit ? pounds.format(item.unit.prixVente*item.quantity) : null } MRU</TD>
              </TR>
            ))}
          </Table>
  
          <View style={styles.totals}>
            <View
              style={{
                minWidth: "256px",
              }}
            >
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    marginBottom: "8px",
                  }}
                >
                  <Text>
                  Type de paiement نوع التسديد
                  </Text>
                  <Text>
                    {paymentType}
                  </Text>
                </View>
                {/* {typeId != 1 &&
                 <View
                     style={{
                       flexDirection: "row",
                       justifyContent: "space-between",
                       marginBottom: "8px",
                     }}
                   >
                     <Text>
                       Client
                     </Text>
                     <Text>
                       {client.name}
                     </Text>
                 </View>
                } */}
                {(typeId === 2 || (typeId == null && paidAmount)) &&
                 <View
                     style={{
                       flexDirection: "row",
                       justifyContent: "space-between",
                       marginBottom: "8px",
                     }}
                   >
                     <Text>
                     Montant payé تم تسديد
                     </Text>
                     <Text>
                     {pounds.format(paidAmount)} MRU
                     </Text>
                 </View>
                }
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    marginBottom: "8px",
                  }}
                >
                  <Text style={styles.textBold}>
                    Montant net الإجمالي
                  </Text>
                  <Text style={styles.textBold}>
                   {pounds.format(invoiceAmount)} MRU
                  </Text>
                </View>

            </View>
          </View>
        </Page>
      </Document>
    );
    return (
      <div className="max-w-2xl mx-auto my-10">
        <div className="w-full h-[500px]">
          <PDFViewer width="100%" height="100%">
            <InvoicePDF />
          </PDFViewer>
        </div>
        <div className="mt-6 flex justify-center">
          <PDFDownloadLink document={<InvoicePDF />} fileName={`facture le ${date ? formatDate(date) : formatDate(now)}.pdf`}>
            {/* <button className="flex items-center bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition duration-300">
              Imprimer la facture
            </button> */}
            <Button
              style={{ fontSize: "20px",  marginBottom: "15px" }}
              variant="contained"
              mt={4}
              fullWidth
            >
              Imprimer la facture سحب الفاتورة
              
            </Button>
          </PDFDownloadLink>
          {closePrint &&
            <Stack style={{width:"100%", display: "flex",  justifyContent: "center", marginTop:"15px"  }}>
              <Button
                      //type="submit"
                      style={{ fontSize: "20px", width: "30%" }}
                      variant="contained"
                      mt={4}
                      //fullWidth
                      onClick={() => closePrint()}
                    >
                    Retourner رجوع
              </Button>
            </Stack>
          }
        </div>
      </div>
    );
  }