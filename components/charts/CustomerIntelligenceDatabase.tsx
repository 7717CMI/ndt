'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'

interface CustomerData {
  // Customer Information
  customerName: string
  companyName: string
  country: string
  typeOfBusiness: string
  riskInvolvedSpecificToNDT: string
  otherKeyInsights: string
  // Contact Details
  keyContactPerson: string
  designationRole: string
  emailAddress: string
  phoneWhatsAppNumber: string
  linkedInProfile: string
  websiteUrl: string
  // Threat Exposure & Risk Drivers (Proposition 2+)
  typesOfThreatsFailureDrivers: string
  pastIncidentsRecentTriggers: string
  othersAssetFailureRisk: string
  // Purchasing Behaviour (Proposition 2+)
  decisionMakers: string
  procurementMethod: string
  approxBudget: string
  // Service Requirements (Proposition 3)
  typeOfNDTRequired: string
  serviceIntensity: string
  preferredContractDuration: string
  technologyExpectations: string
  otherKeyDetails: string
  // CMI Insights (Proposition 3)
  customerBenchmarkingSummary: string
  additionalCommentsByCMI: string
}

// Sample data for NDT market with placeholder "xx" values
const sampleCustomerData: CustomerData[] = Array.from({ length: 9 }, (_, i) => ({
  customerName: `Customer ${i + 1}`,
  companyName: 'xx',
  country: 'xx',
  typeOfBusiness: 'xx',
  riskInvolvedSpecificToNDT: 'xx',
  otherKeyInsights: 'xx',
  keyContactPerson: 'xx',
  designationRole: 'xx',
  emailAddress: 'xx',
  phoneWhatsAppNumber: 'xx',
  linkedInProfile: 'xx',
  websiteUrl: 'xx',
  typesOfThreatsFailureDrivers: 'xx',
  pastIncidentsRecentTriggers: 'xx',
  othersAssetFailureRisk: 'xx',
  decisionMakers: 'xx',
  procurementMethod: 'xx',
  approxBudget: 'xx',
  typeOfNDTRequired: 'xx',
  serviceIntensity: 'xx',
  preferredContractDuration: 'xx',
  technologyExpectations: 'xx',
  otherKeyDetails: 'xx',
  customerBenchmarkingSummary: 'xx',
  additionalCommentsByCMI: 'xx',
}))

interface AccordionProps {
  title: string
  isOpen: boolean
  onToggle: () => void
  children: React.ReactNode
}

function Accordion({ title, isOpen, onToggle, children }: AccordionProps) {
  return (
    <div className="border border-gray-200 rounded-lg mb-4">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-6 py-4 bg-white hover:bg-gray-50 rounded-lg transition-colors"
      >
        <span className="text-lg font-semibold text-black">{title}</span>
        {isOpen ? (
          <ChevronUp className="h-5 w-5 text-gray-500" />
        ) : (
          <ChevronDown className="h-5 w-5 text-gray-500" />
        )}
      </button>
      {isOpen && (
        <div className="px-2 pb-4 bg-white rounded-b-lg">
          {children}
        </div>
      )}
    </div>
  )
}

interface CustomerIntelligenceDatabaseProps {
  title?: string
  height?: number
}

export default function CustomerIntelligenceDatabase({ title }: CustomerIntelligenceDatabaseProps) {
  const [openProposition, setOpenProposition] = useState<number | null>(1)

  const toggleProposition = (num: number) => {
    setOpenProposition(openProposition === num ? null : num)
  }

  // Shared cell styles
  const thCustomerInfo = "bg-[#FFF0E0] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black"
  const thContactDetails = "bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black"
  const thThreatExposure = "bg-[#E8D0F0] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black"
  const thPurchasing = "bg-[#D0F0D0] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black"
  const thServiceReq = "bg-[#FFF0E0] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black"
  const thCMI = "bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black"
  const tdBase = "border border-gray-300 px-3 py-2 text-sm text-black"

  // ── Customer Information header cells (shared across all propositions)
  const renderCustomerInfoHeaders = () => (
    <>
      <th className={`${thCustomerInfo} min-w-[120px]`}>Customer Name</th>
      <th className={`${thCustomerInfo} min-w-[130px]`}>Company Name</th>
      <th className={`${thCustomerInfo} min-w-[100px]`}>Country</th>
      <th className={`${thCustomerInfo} min-w-[130px]`}>Type of Business</th>
      <th className={`${thCustomerInfo} min-w-[150px]`}>Risk Involved Specific to NDT</th>
      <th className={`${thCustomerInfo} min-w-[180px]`}>
        <div>Other Key Insights</div>
        <div className="font-normal text-[10px] text-gray-600">(operating footprint, asset age/criticality, estimated annual)</div>
      </th>
    </>
  )

  // ── Contact Details header cells (shared across all propositions)
  const renderContactDetailsHeaders = () => (
    <>
      <th className={`${thContactDetails} min-w-[130px]`}>Key Contact Person</th>
      <th className={`${thContactDetails} min-w-[130px]`}>Designation/Role</th>
      <th className={`${thContactDetails} min-w-[150px]`}>Email Address</th>
      <th className={`${thContactDetails} min-w-[140px]`}>Phone/WhatsApp Number</th>
      <th className={`${thContactDetails} min-w-[140px]`}>LinkedIn Profile</th>
      <th className={`${thContactDetails} min-w-[120px]`}>Website URL</th>
    </>
  )

  // ── Customer Information data cells
  const renderCustomerInfoCells = (c: CustomerData) => (
    <>
      <td className={tdBase}>{c.customerName}</td>
      <td className={tdBase}>{c.companyName}</td>
      <td className={tdBase}>{c.country}</td>
      <td className={tdBase}>{c.typeOfBusiness}</td>
      <td className={tdBase}>{c.riskInvolvedSpecificToNDT}</td>
      <td className={tdBase}>{c.otherKeyInsights}</td>
    </>
  )

  // ── Contact Details data cells
  const renderContactDetailsCells = (c: CustomerData) => (
    <>
      <td className={tdBase}>{c.keyContactPerson}</td>
      <td className={tdBase}>{c.designationRole}</td>
      <td className={tdBase}>{c.emailAddress}</td>
      <td className={tdBase}>{c.phoneWhatsAppNumber}</td>
      <td className={tdBase}>{c.linkedInProfile}</td>
      <td className={tdBase}>{c.websiteUrl}</td>
    </>
  )

  // ═══════════════════════════════════════
  // Proposition 1: Customer Information + Contact Details
  // ═══════════════════════════════════════
  const renderProposition1Table = () => (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse">
        <thead>
          {/* Group headers */}
          <tr>
            <th colSpan={6} className="bg-[#E8C4A0] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Customer Information
            </th>
            <th colSpan={6} className="bg-[#87CEEB] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Contact Details
            </th>
          </tr>
          {/* Column headers */}
          <tr>
            {renderCustomerInfoHeaders()}
            {renderContactDetailsHeaders()}
          </tr>
        </thead>
        <tbody>
          {sampleCustomerData.map((customer, index) => (
            <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
              {renderCustomerInfoCells(customer)}
              {renderContactDetailsCells(customer)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )

  // ═══════════════════════════════════════
  // Proposition 2: Prop 1 + Threat Exposure & Risk Drivers + Purchasing Behaviour
  // ═══════════════════════════════════════
  const renderProposition2Table = () => (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse">
        <thead>
          {/* Group headers */}
          <tr>
            <th colSpan={6} className="bg-[#E8C4A0] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Customer Information
            </th>
            <th colSpan={6} className="bg-[#87CEEB] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Contact Details
            </th>
            <th colSpan={3} className="bg-[#C8A2C8] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Threat Exposure &amp; Risk Drivers
            </th>
            <th colSpan={3} className="bg-[#90EE90] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Purchasing Behaviour
            </th>
          </tr>
          {/* Column headers */}
          <tr>
            {renderCustomerInfoHeaders()}
            {renderContactDetailsHeaders()}
            {/* Threat Exposure & Risk Drivers */}
            <th className={`${thThreatExposure} min-w-[150px]`}>
              <div>Types of Threats / Failure Drivers</div>
            </th>
            <th className={`${thThreatExposure} min-w-[150px]`}>
              <div>Past Incidents or Recent Triggers</div>
            </th>
            <th className={`${thThreatExposure} min-w-[180px]`}>
              <div>Others</div>
              <div className="font-normal text-[10px] text-gray-600">(Asset Failure Risk, Safety Risk, Environmental Risk, etc.)</div>
            </th>
            {/* Purchasing Behaviour */}
            <th className={`${thPurchasing} min-w-[160px]`}>
              <div>Decision-makers</div>
              <div className="font-normal text-[10px] text-gray-600">(CSO, CISO, and Others)</div>
            </th>
            <th className={`${thPurchasing} min-w-[140px]`}>Procurement Method</th>
            <th className={`${thPurchasing} min-w-[120px]`}>Approx. Budget</th>
          </tr>
        </thead>
        <tbody>
          {sampleCustomerData.map((customer, index) => (
            <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
              {renderCustomerInfoCells(customer)}
              {renderContactDetailsCells(customer)}
              {/* Threat Exposure & Risk Drivers */}
              <td className={tdBase}>{customer.typesOfThreatsFailureDrivers}</td>
              <td className={tdBase}>{customer.pastIncidentsRecentTriggers}</td>
              <td className={tdBase}>{customer.othersAssetFailureRisk}</td>
              {/* Purchasing Behaviour */}
              <td className={tdBase}>{customer.decisionMakers}</td>
              <td className={tdBase}>{customer.procurementMethod}</td>
              <td className={tdBase}>{customer.approxBudget}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )

  // ═══════════════════════════════════════
  // Proposition 3: Prop 2 + Service Requirements + CMI Insights
  // ═══════════════════════════════════════
  const renderProposition3Table = () => (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse">
        <thead>
          {/* Group headers */}
          <tr>
            <th colSpan={6} className="bg-[#E8C4A0] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Customer Information
            </th>
            <th colSpan={6} className="bg-[#87CEEB] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Contact Details
            </th>
            <th colSpan={3} className="bg-[#C8A2C8] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Threat Exposure &amp; Risk Drivers
            </th>
            <th colSpan={3} className="bg-[#90EE90] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Purchasing Behaviour
            </th>
            <th colSpan={5} className="bg-[#E8C4A0] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Service Requirements
            </th>
            <th colSpan={2} className="bg-[#87CEEB] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              CMI Insights
            </th>
          </tr>
          {/* Column headers */}
          <tr>
            {renderCustomerInfoHeaders()}
            {renderContactDetailsHeaders()}
            {/* Threat Exposure & Risk Drivers */}
            <th className={`${thThreatExposure} min-w-[150px]`}>
              <div>Types of Threats / Failure Drivers</div>
            </th>
            <th className={`${thThreatExposure} min-w-[150px]`}>
              <div>Past Incidents or Recent Triggers</div>
            </th>
            <th className={`${thThreatExposure} min-w-[180px]`}>
              <div>Others</div>
              <div className="font-normal text-[10px] text-gray-600">(Asset Failure Risk, Safety Risk, Environmental Risk, etc.)</div>
            </th>
            {/* Purchasing Behaviour */}
            <th className={`${thPurchasing} min-w-[160px]`}>
              <div>Decision-makers</div>
              <div className="font-normal text-[10px] text-gray-600">(CSO, CISO, and Others)</div>
            </th>
            <th className={`${thPurchasing} min-w-[140px]`}>Procurement Method</th>
            <th className={`${thPurchasing} min-w-[120px]`}>Approx. Budget</th>
            {/* Service Requirements */}
            <th className={`${thServiceReq} min-w-[140px]`}>Type of NDT Required</th>
            <th className={`${thServiceReq} min-w-[150px]`}>
              <div>Service Intensity</div>
              <div className="font-normal text-[10px] text-gray-600">(Periodic, shutdown-based, etc.)</div>
            </th>
            <th className={`${thServiceReq} min-w-[160px]`}>
              <div>Preferred Contract Duration</div>
              <div className="font-normal text-[10px] text-gray-600">(Daily/Monthly/Yearly)</div>
            </th>
            <th className={`${thServiceReq} min-w-[180px]`}>
              <div>Technology Expectations</div>
              <div className="font-normal text-[10px] text-gray-600">(Digital reports, corrosion trending, asset dashboards)</div>
            </th>
            <th className={`${thServiceReq} min-w-[180px]`}>
              <div>Other Key Details</div>
              <div className="font-normal text-[10px] text-gray-600">(certifications required, site access rules, safety permit conditions, rope)</div>
            </th>
            {/* CMI Insights */}
            <th className={`${thCMI} min-w-[180px]`}>
              <div>Customer Benchmarking Summary</div>
              <div className="font-normal text-[10px] text-gray-600">(covers: attractiveness, contract potential)</div>
            </th>
            <th className={`${thCMI} min-w-[180px]`}>
              <div>Additional Comments / Notes by CMI Team</div>
              <div className="font-normal text-[10px] text-gray-600">(covers: lead priority, pain points)</div>
            </th>
          </tr>
        </thead>
        <tbody>
          {sampleCustomerData.map((customer, index) => (
            <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
              {renderCustomerInfoCells(customer)}
              {renderContactDetailsCells(customer)}
              {/* Threat Exposure & Risk Drivers */}
              <td className={tdBase}>{customer.typesOfThreatsFailureDrivers}</td>
              <td className={tdBase}>{customer.pastIncidentsRecentTriggers}</td>
              <td className={tdBase}>{customer.othersAssetFailureRisk}</td>
              {/* Purchasing Behaviour */}
              <td className={tdBase}>{customer.decisionMakers}</td>
              <td className={tdBase}>{customer.procurementMethod}</td>
              <td className={tdBase}>{customer.approxBudget}</td>
              {/* Service Requirements */}
              <td className={tdBase}>{customer.typeOfNDTRequired}</td>
              <td className={tdBase}>{customer.serviceIntensity}</td>
              <td className={tdBase}>{customer.preferredContractDuration}</td>
              <td className={tdBase}>{customer.technologyExpectations}</td>
              <td className={tdBase}>{customer.otherKeyDetails}</td>
              {/* CMI Insights */}
              <td className={tdBase}>{customer.customerBenchmarkingSummary}</td>
              <td className={tdBase}>{customer.additionalCommentsByCMI}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )

  return (
    <div className="w-full">
      <h2 className="text-xl font-bold text-black mb-6">{title || 'Customer Intelligence Database'}</h2>

      <Accordion
        title="Proposition 1 - Basic"
        isOpen={openProposition === 1}
        onToggle={() => toggleProposition(1)}
      >
        {renderProposition1Table()}
      </Accordion>

      <Accordion
        title="Proposition 2 - Advanced"
        isOpen={openProposition === 2}
        onToggle={() => toggleProposition(2)}
      >
        {renderProposition2Table()}
      </Accordion>

      <Accordion
        title="Proposition 3 - Premium"
        isOpen={openProposition === 3}
        onToggle={() => toggleProposition(3)}
      >
        {renderProposition3Table()}
      </Accordion>
    </div>
  )
}
